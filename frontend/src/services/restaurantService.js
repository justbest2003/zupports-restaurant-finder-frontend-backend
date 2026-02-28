import api from "./api";

export const restaurantService = {
    search: async (keyword) => {
        if (!keyword || !keyword.trim()) {
            const response = await api.get("/restaurants");
            return response.data;
        }
        const response = await api.get("/restaurants/search", { params: { q: keyword } });
        return response.data;
    }
};
