import { ENV } from "../config/env.js";
import mongoose from "mongoose";
import Restaurant from "../models/Restaurant.js";
import SearchCache from "../models/SearchCache.js";
import mockRestaurants from "../data/mockRestaurants.js";

const MONGODB_URI = ENV.MONGODB_URI;

async function seed() {
    try {
        console.log("Connecting to MongoDB...");
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB");

        // Clear existing data
        console.log("Clearing existing data...");
        await Restaurant.deleteMany({});
        await SearchCache.deleteMany({});

        // Insert mock restaurants
        console.log("Inserting mock restaurants...");
        const result = await Restaurant.insertMany(mockRestaurants);
        console.log(`Inserted ${result.length} restaurants`);

        // Create indexes
        console.log("Creating indexes...");
        await Restaurant.createIndexes();
        await SearchCache.createIndexes();
        console.log("Indexes created");

        // Print summary
        console.log("\n--- Seed Summary ---");
        console.log(`Total restaurants: ${result.length}`);

        const areas = {};
        result.forEach((r) => {
            areas[r.area] = (areas[r.area] || 0) + 1;
        });
        console.log("By area:");
        Object.entries(areas)
            .sort((a, b) => b[1] - a[1])
            .forEach(([area, count]) => {
                console.log(`  ${area}: ${count}`);
            });

        console.log("\nSeed completed successfully!");
        process.exit(0);
    } catch (error) {
        console.error("Seed error:", error.message);
        process.exit(1);
    }
}

seed();
