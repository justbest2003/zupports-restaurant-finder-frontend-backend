# ZUPPORTS Restaurant Finder - Backend

This is the backend for the ZUPPORTS Restaurant Finder application. It provides a RESTful API to manage and search restaurant data, utilizing MongoDB for storage and search caching.

## 🛠 Tech Stack
- **Node.js & Express.js:** Fast, unopinionated web framework for building the RESTful API.
- **MongoDB & Mongoose:** NoSQL database and ODM for storing restaurant data and search caches.
- **Cors & dotenv:** Middleware for handling cross-origin requests and environment variables.

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **MongoDB** (Running locally or a MongoDB Atlas URI)

### Installation
1. Navigate to the `backend` directory (if not already there):
   ```bash
   cd backend
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Create a `.env` file in the `backend` root directory.
   - Add the following variables (adjust the MongoDB URI if necessary):
     ```env
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/restaurant-finder
     CACHE_TTL_SECONDS=3600
     ```
4. **Seed the database (Important):**
   - Run the seed script to populate MongoDB with initial mock restaurant data:
     ```bash
     npm run seed
     ```

## 🏃‍♂️ How to Run

1. **Start the Backend Server:**
   ```bash
   npm run dev
   ```
   *The server should start on `http://localhost:5000` and confirm a successful MongoDB connection.*

## ⚠️ Known Issues / Notes

- **MongoDB TTL Cache Issue:** The `CACHE_TTL_SECONDS` variable determines how long search queries are cached in the database. When adapting the `.env` value (e.g. changing from `3600` to `60` seconds), the previously created TTL index rule inside MongoDB will **not** be automatically overwritten. To apply the newly configured TTL interval, the existing index or the entire `searchcaches` collection must be dropped manually first so Mongoose can rebuild the updated index on startup. Also, note that MongoDB's background thread removes expired documents every 60 seconds by default, so documents may persist slightly longer than strictly defined.
- **Mock Data Scope:** The application currently relies on a seeded mock database `MockData` centered around the "Bang Sue" area.
