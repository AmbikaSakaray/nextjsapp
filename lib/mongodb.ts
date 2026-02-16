import mongoose from 'mongoose';

/**
 * MongoDB connection URI from environment variables
 * Ensure MONGODB_URI is defined in your .env.local file
 */
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
    throw new Error(
        'Please define the MONGODB_URI environment variable inside .env.local'
    );
}

/**
 * Global type definition for cached mongoose connection
 * This prevents TypeScript errors when accessing global.mongoose
 */
interface MongooseCache {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
}

/**
 * Extend the global namespace to include mongoose cache
 * This allows us to persist the connection across hot reloads in development
 */
declare global {
    // eslint-disable-next-line no-var
    var mongoose: MongooseCache | undefined;
}

/**
 * Initialize the cached connection object
 * In development, this prevents creating multiple connections during hot reloads
 */
let cached: MongooseCache = global.mongoose || { conn: null, promise: null };

if (!global.mongoose) {
    global.mongoose = cached;
}

/**
 * Establishes and maintains a connection to MongoDB
 *
 * Uses connection caching to:
 * - Reuse existing connections in serverless environments
 * - Prevent connection exhaustion during development hot reloads
 * - Improve performance by avoiding unnecessary reconnections
 *
 * @returns Promise that resolves to the Mongoose instance
 * @throws Error if connection fails or MONGODB_URI is not defined
 */
async function connectDB(): Promise<typeof mongoose> {
    // Return existing connection if available
    if (cached.conn) {
        return cached.conn;
    }

    // Return pending connection promise if one exists
    if (!cached.promise) {
        const opts = {
            bufferCommands: false, // Disable mongoose buffering to fail fast in serverless
        };

        // Create new connection promise
        cached.promise = mongoose.connect(MONGODB_URI!, opts).then((mongoose) => {
            console.log('✅ MongoDB connected successfully');
            return mongoose;
        });
    }

    try {
        // Wait for connection to complete
        cached.conn = await cached.promise;
    } catch (error) {
        // Clear the promise on error to allow retry on next call
        cached.promise = null;
        console.error('❌ MongoDB connection error:', error);
        throw error;
    }

    return cached.conn;
}

export default connectDB;
