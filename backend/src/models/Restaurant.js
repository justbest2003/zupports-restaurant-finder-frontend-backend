import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            index: true,
        },
        nameEn: {
            type: String,
            default: "",
        },
        category: {
            type: String,
            required: true,
        },
        rating: {
            type: Number,
            min: 1,
            max: 5,
            default: 4,
        },
        reviewCount: {
            type: Number,
            default: 0,
        },
        priceLevel: {
            type: Number,
            min: 1,
            max: 4,
            default: 2,
        },
        address: {
            type: String,
            required: true,
        },
        lat: {
            type: Number,
            required: true,
        },
        lng: {
            type: Number,
            required: true,
        },
        image: {
            type: String,
            default: "",
        },
        phone: {
            type: String,
            default: "",
        },
        openNow: {
            type: Boolean,
            default: true,
        },
        area: {
            type: String,
            required: true,
            index: true,
        },
    },
    {
        timestamps: true,
    }
);

// Text index for search
restaurantSchema.index({ name: "text", nameEn: "text", area: "text", category: "text" });

const Restaurant = mongoose.model("Restaurant", restaurantSchema);

export default Restaurant;
