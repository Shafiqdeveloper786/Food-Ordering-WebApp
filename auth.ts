import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Facebook from "next-auth/providers/facebook";
import Credentials from "next-auth/providers/credentials";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import clientPromise from "@/lib/mongodb-client";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: MongoDBAdapter(clientPromise),
  session: {
    strategy: "jwt",
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID || "placeholder_google_id",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "placeholder_google_secret",
      allowDangerousEmailAccountLinking: false, // Security: do NOT automatically link accounts
    }),
    Facebook({
      clientId: process.env.FACEBOOK_CLIENT_ID || "placeholder_facebook_id",
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET || "placeholder_facebook_secret",
      allowDangerousEmailAccountLinking: false, // Security: do NOT automatically link accounts
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        await connectToDatabase();
        const user = await User.findOne({ email: credentials.email });
        if (!user) {
          throw new Error("No user found with this email");
        }

        if (user.provider && user.provider !== "credentials") {
          throw new Error(`EmailRegisteredWithSocial:${user.provider}`);
        }

        if (!user.passwordHash) {
          throw new Error("Password login is not set up for this account");
        }

        const isValid = await bcrypt.compare(
          credentials.password as string,
          user.passwordHash
        );
        if (!isValid) {
          throw new Error("Incorrect password");
        }

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role || "user",
        };
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (!user.email || !account) return false;

      await connectToDatabase();
      const dbUser = await User.findOne({ email: user.email });

      if (dbUser) {
        // If they sign in with a different provider than the registered one, block and redirect
        if (dbUser.provider && dbUser.provider !== account.provider) {
          return `/login?error=ProviderConflict&provider=${dbUser.provider}`;
        }

        // Keep local provider in sync if missing
        let updated = false;
        if (!dbUser.provider) {
          dbUser.provider = account.provider;
          updated = true;
        }
        if (!dbUser.role) {
          dbUser.role = "user";
          updated = true;
        }
        if (updated) {
          await dbUser.save();
        }
      }
      return true;
    },
    async jwt({ token, user, account }) {
      // First sign in
      if (user) {
        token.id = user.id;
        token.role = user.role || "user";
        if (account) {
          token.provider = account.provider;
        }
      } else if (token.email && !token.role) {
        // Fallback for HMR: fetch from DB
        await connectToDatabase();
        const dbUser = await User.findOne({ email: token.email });
        if (dbUser) {
          token.id = dbUser._id.toString();
          token.role = dbUser.role || "user";
          token.provider = dbUser.provider;
        }
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        session.user.role = (token.role as string) || "user";
      }
      return session;
    },
  },
  events: {
    // NextAuth event triggered exactly once when a new user account is created via adapters (OAuth)
    async createUser({ user }) {
      if (user.email) {
        try {
          const { sendWelcomeEmail } = await import("@/lib/email");
          await sendWelcomeEmail(user.email, user.name || "Customer");
        } catch (err: any) {
          console.error("❌ Failed to send welcome email in NextAuth event:", err.message);
        }
      }
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET,
});
