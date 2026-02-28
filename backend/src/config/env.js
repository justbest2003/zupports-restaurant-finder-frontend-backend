import "dotenv/config";

export const ENV = {
    PORT: process.env.PORT,
    MONGODB_URI: process.env.MONGODB_URI,
    CACHE_TTL_SECONDS: process.env.CACHE_TTL_SECONDS,
};