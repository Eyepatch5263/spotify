import "server-only";

import mongoose from "mongoose";

const globalForMongoose = globalThis as typeof globalThis & {
  mongooseCache?: {
    connection: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
  };
};

const cache = (globalForMongoose.mongooseCache ??= {
  connection: null,
  promise: null,
});

export async function connectDB() {
  if (cache.connection?.connection.readyState === 1) return cache.connection;

  const uri = process.env.MONGO_DB_URI;
  if (!uri) throw new Error("MONGO_DB_URI is not configured");

  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, { authSource: "admin" });
  }

  try {
    cache.connection = await cache.promise;
    return cache.connection;
  } catch (error) {
    cache.promise = null;
    throw error;
  }
}
