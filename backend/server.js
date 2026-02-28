import express from "express";
import cors from "cors";
import { connectDB } from "./src/config/db.js";
import { ENV } from "./src/config/env.js";
import restaurantRoute from "./src/routes/restaurantRoute.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => {
    res.send("WELCOME TO ZUPPORTS RESTAURANT FINDER API IS RUNNING...");
});

app.use("/api/restaurants", restaurantRoute);

// Start server
const startServer = async () => {
    try {
        await connectDB();
        app.listen(ENV.PORT, () => console.log(`Server is running on http://localhost:${ENV.PORT}`));
    } catch (error) {
        console.error("Error starting the server", error);
    }
};

startServer();
