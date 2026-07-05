import mongoose from "mongoose";
import dns from "dns";

// Force Google/Cloudflare DNS — fixes SRV lookup failures on ISPs like PTCL
// that block or mis-handle MongoDB Atlas's mongodb+srv:// DNS SRV records
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1", "1.0.0.1"]);

const MONGODB_URI = process.env.MONGODB_URI;

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseGlobal: MongooseCache | undefined;
}

let cached = global.mongooseGlobal || { conn: null, promise: null };
if (!global.mongooseGlobal) {
  global.mongooseGlobal = cached;
}

export async function connectToDatabase() {
  if (!MONGODB_URI) {
    throw new Error(
      "MONGODB_URI is not defined. Please add it to your .env.local file."
    );
  }

  // Return cached connection immediately
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 15000,
        socketTimeoutMS: 45000,
        connectTimeoutMS: 15000,
        maxPoolSize: 10,
        retryWrites: true,
        family: 4, // Force IPv4 — prevents IPv6 fallback issues
      })
      .then((instance) => {
        console.log("✅ Mongoose connected to MongoDB Atlas");
        return instance;
      })
      .catch((err: Error) => {
        // Reset promise so next request retries
        cached.promise = null;

        console.error("❌ Mongoose connection error:", err.message);

        if (
          err.message?.includes("querySrv") ||
          err.message?.includes("ECONNREFUSED") ||
          err.message?.includes("ENOTFOUND") ||
          err.message?.includes("ETIMEOUT")
        ) {
          throw new Error(
            "Cannot reach MongoDB Atlas. DNS SRV lookup failed. " +
              "Check your internet connection or try running: " +
              "nslookup _mongodb._tcp.cluster0.nrogubf.mongodb.net 8.8.8.8"
          );
        }

        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}
