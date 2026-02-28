# ZUPPORTS Restaurant Finder - Frontend

This is the frontend for the ZUPPORTS Restaurant Finder application. It provides a responsive, interactive UI with a map view and robust search capabilities.

## 🛠 Tech Stack
- **React 19** (via Vite): Fast and modern UI library for building the application.
- **Tailwind CSS v4:** Utility-first CSS framework for rapid and responsive styling.
- **React-Leaflet:** React components for Leaflet maps to display interactive restaurant locations.
- **Axios:** Promise-based HTTP client for making API requests to the backend.
- **Lucide React:** Beautiful and consistent open-source icons.

## 🚀 Setup Instructions

### Prerequisites
- **Node.js** (v18 or higher recommended)
- The backend server must be running for data fetching.

### Installation
1. Navigate to the `frontend` directory (if not already there):
   ```bash
   cd frontend
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Create a `.env` file in the `frontend` root directory.
   - Add the following variable pointing to your local backend:
     ```env
     VITE_API_URL=http://localhost:5000/api
     ```

## 🏃‍♂️ How to Run and Test

1. **Start the Frontend Development Server:**
   ```bash
   npm run dev
   ```
   *The application will typically be accessible at `http://localhost:5173`.*

2. **Testing the Application:**
   - Open your browser and navigate to the frontend URL.
   - You should see the default search results for "Bang Sue" and the interactive map.
   - Type a keyword (e.g., "Cafe") and press **Enter** or click the search icon.
   - Notice the `cached: true` indicator in the API response (via browser Developer Tools -> Network tab) if you repeat the same search keyword.
   - Shrink your browser window to test the mobile responsive toggle between the List view and Map view.

## ⚠️ Known Issues / Notes

- **Map Tile Loading on Mobile:** When toggling between the List and Map views on very small screens, there might be a slight micro-delay before the map tiles fully render and fit bounds. This is a known behavior of Leaflet.js when a map container's CSS `display` property changes from `none` to `block`. (A fix using `map.invalidateSize()` has been implemented to mitigate this significantly).
- **Image placeholders:** The restaurant images included in the mock data are currently sourced from Unsplash source URLs. If the external image service is down or rate-limited, images may fail to load.
