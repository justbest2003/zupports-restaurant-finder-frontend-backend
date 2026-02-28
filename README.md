# ZUPPORTS Restaurant Finder

A full-stack responsive web application that allows users to search for restaurants based on a keyword. The application features a dynamic map view, robust backend caching, and a responsive design tailored for both desktop and mobile experiences.

## ✨ Features
- **Search Functionality:** Find restaurants by name, category, or location (default: Bang Sue).
- **Interactive Map:** Visualize restaurant locations using Leaflet map integration with auto-fitting bounds.
- **Responsive Layout:** Dedicated List and Map views optimized for mobile devices, and a combined view for larger screens.
- **Smart Caching:** Database-level caching for repeated keyword searches to optimize performance and reduce external API calls.
- **Data seeding:** Included seed script to easily populate the database with mock restaurant data.

## 📂 Project Structure

This project is divided into two main parts:

- **[Frontend](./frontend/README.md)**: The React/Vite application. Please refer to the `frontend/README.md` for tech stack, setup, and instructions to run the UI.
- **[Backend](./backend/README.md)**: The Node.js/Express API. Please refer to the `backend/README.md` for tech stack, database preparation, and instructions to run the server.

Both servers (frontend and backend) need to be running simultaneously to use the application fully.
