import mongoose from "mongoose";
import { ENV } from "../config/env.js";

const searchCacheSchema = new mongoose.Schema({
    keyword: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true,
    },
    results: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Restaurant",
        },
    ],
    createdAt: {
        type: Date,
        default: Date.now,
        expires: parseInt(ENV.CACHE_TTL_SECONDS), // TTL index auto-delete after expiry
    },
});

const SearchCache = mongoose.model("SearchCache", searchCacheSchema);

export default SearchCache;

