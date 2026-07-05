import { MongoClient, MongoClientOptions, ServerApiVersion } from "mongodb";
import dns from "dns";

// Force Google/Cloudflare DNS — fixes SRV lookup failures on ISPs like PTCL
dns.setDefaultResultOrder("ipv4first");
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1", "1.0.0.1"]);

const uri = process.env.MONGODB_URI || "";

const options: MongoClientOptions = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
  serverSelectionTimeoutMS: 15000,
  connectTimeoutMS: 15000,
  socketTimeoutMS: 45000,
  maxPoolSize: 10,
  family: 4, // Force IPv4 to avoid IPv6 resolution issues
};

type GlobalMongo = typeof globalThis & {
  _mongoClient?: MongoClient;
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClientPromise(): Promise<MongoClient> {
  if (!uri) {
    // No URI during build — never-resolving promise is safe
    return new Promise(() => {});
  }

  const g = global as GlobalMongo;

  if (process.env.NODE_ENV === "development") {
    // Reuse across HMR hot-reloads in development
    if (!g._mongoClientPromise) {
      g._mongoClient = new MongoClient(uri, options);
      g._mongoClientPromise = g._mongoClient
        .connect()
        .then((c) => {
          console.log("✅ MongoClient (NextAuth adapter) connected");
          return c;
        })
        .catch((err: Error) => {
          // Reset so next request retries fresh
          g._mongoClientPromise = undefined;
          g._mongoClient = undefined;
          console.error("❌ MongoClient error:", err.message);
          throw err;
        });
    }
    return g._mongoClientPromise!;
  }

  // Production: new client per cold start
  return new MongoClient(uri, options).connect();
}

const clientPromise: Promise<MongoClient> = getClientPromise();

export default clientPromise;
