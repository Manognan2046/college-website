/**
 * lib/mongoose.js
 * Minimal Mongoose connection helper for Next.js (App Router).
 * Keeps a cached connection across module reloads to avoid creating
 * new connections in development/hot-reload environments.
 */

import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.warn(
    "MONGODB_URI is not set. Mongoose will throw if used without it."
  );
}

let cached = global._mongooseCache || { conn: null, promise: null };
global._mongooseCache = cached;

async function connect() {
  if (!MONGODB_URI) {
    throw new Error(
      "Please define the MONGODB_URI environment variable inside .env.local"
    );
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      // Recommended options
      bufferCommands: false,
      // other options can be set here
    };
    cached.promise = mongoose
      .connect(MONGODB_URI, opts)
      .then((mongooseInstance) => {
        return mongooseInstance.connection;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connect;
export { mongoose };
