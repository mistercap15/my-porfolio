import { MongoClient } from "mongodb";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

// Share in-flight connections across requests and allow retries after an outage.
export default function getClient() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is missing");
  return (global._mongoClientPromise ??= new MongoClient(uri).connect().catch((error) => {
    global._mongoClientPromise = undefined;
    throw error;
  }));
}
