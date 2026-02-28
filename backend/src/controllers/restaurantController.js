import Restaurant from "../models/Restaurant.js";
import SearchCache from "../models/SearchCache.js";

// escape regex special characters
const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/restaurants
// List all restaurants
export const getAllRestaurants = async (req, res) => {
    try {
        const restaurants = await Restaurant.find();
        return res.json({
            success: true,
            count: restaurants.length,
            data: restaurants,
        });
    } catch (error) {
        console.error("Error getting restaurants:", error.message);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

// GET /api/restaurants/search?q=keyword
// Search restaurants with MongoDB cache
export const searchRestaurants = async (req, res) => {
    try {
        const keyword = (req.query.q || "").trim().toLowerCase();

        if (!keyword) {
            return res.status(400).json({
                success: false,
                message: "Search keyword (q) is required",
            });
        }

        // Check cache
        const cached = await SearchCache.findOne({ keyword }).populate("results");

        if (cached) {
            return res.json({
                success: true,
                count: cached.results.length,
                cached: true,
                data: cached.results,
            });
        }

        // Cache miss text search first
        let restaurants;

        try {
            restaurants = await Restaurant.find(
                { $text: { $search: keyword } },
                { score: { $meta: "textScore" } }
            ).sort({ score: { $meta: "textScore" } });
        } catch (err) {
            restaurants = [];
        }

        // Fallback to regex if text search yields nothing
        if (restaurants.length === 0) {
            const escaped = escapeRegex(keyword);
            const regex = new RegExp(escaped, "i");

            restaurants = await Restaurant.find({
                $or: [
                    { name: regex },
                    { nameEn: regex },
                    { area: regex },
                    { category: regex },
                    { address: regex },
                ],
            }).sort({ rating: -1 });
        }

        // Store in cache
        if (restaurants.length > 0) {
            await SearchCache.findOneAndUpdate(
                { keyword },
                {
                    keyword,
                    results: restaurants.map((r) => r._id),
                    createdAt: new Date(),
                },
                { upsert: true, returnDocument: "after" }
            );
        }

        return res.json({
            success: true,
            count: restaurants.length,
            cached: false,
            data: restaurants,
        });
    } catch (error) {
        console.error("Search error:", error.message);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};