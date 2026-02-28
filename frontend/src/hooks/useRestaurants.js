import { useState, useEffect } from "react";
import { restaurantService } from "../services/restaurantService";

export function useRestaurants(initialQuery = "") {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [query, setQuery] = useState(initialQuery);

    useEffect(() => {
        const fetchRestaurants = async () => {
            setLoading(true);
            try {
                const res = await restaurantService.search(query);
                setData(res.data);
            } catch (error) {
                console.error("Error fetching restaurants:", error);
                setError(error.message || "Failed to fetch");
                setData([]);
            } finally {
                setLoading(false);
            }
        };
        fetchRestaurants();
    }, [query]);

    return { data, loading, error, query, setQuery };
}
