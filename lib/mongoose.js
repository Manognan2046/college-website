import mongoose from "mongoose";
// Ensure models are registered on the mongoose singleton so populate() works
// Importing model files has no runtime cost other than registration.
import "../models/Course.js";
import "../models/Student.js";
import "../models/Faculty.js";
import "../models/Department.js";
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.warn(
    "MONGODB_URI is not set. Mongoose will throw if used without it."
  );
}

let cached = global._mongooseCache || { conn: null, promise: null };
global._mongooseCache = cached;

async function connectionToDB() {
  try {
    if (!MONGODB_URI) {
      throw new Error(
        "Please define the MONGODB_URI environment variable inside .env"
      );
    }
    if (cached.conn) {
      return cached.conn;
    }

    if (!cached.promise) {
      // Disable mongoose buffering (so operations error instead of queueing)
      mongoose.set("bufferCommands", false);

      const opts = {
        // recommended options
        useNewUrlParser: true,
        useUnifiedTopology: true,
        // fail fast if server selection cannot be made
        serverSelectionTimeoutMS: 10000,
      };

      cached.promise = mongoose
        .connect(MONGODB_URI, opts)
        .then((mongooseInstance) => {
          return mongooseInstance.connection;
        });
    }

    cached.conn = await cached.promise;
    console.log("Connected DB");
    return cached.conn;
  } catch (e) {
    // Log and re-throw so callers see connection failure instead of continuing
    console.error("MongoDB connection error:", e);
    throw e;
  }
}

export default connectionToDB;
export { mongoose };
