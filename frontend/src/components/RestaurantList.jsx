import { UtensilsCrossed, AlertCircle } from "lucide-react";
import RestaurantCard, { RestaurantCardSkeleton } from "./RestaurantCard";

export default function RestaurantList({
    restaurants,
    loading,
    error,
    selectedId,
    onSelect,
}) {
    // Loading state
    if (loading) {
        return (
            <div className="space-y-3">
                {[...Array(6)].map((_, i) => (
                    <RestaurantCardSkeleton key={i} />
                ))}
            </div>
        );
    }

    // Error state
    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-16 px-4">
                <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mb-4">
                    <AlertCircle className="w-8 h-8 text-red-400" />
                </div>
                <h3 className="text-lg font-semibold text-surface-800 mb-1">
                    เกิดข้อผิดพลาด
                </h3>
                <p className="text-sm text-surface-500 text-center max-w-sm">
                    {error}
                </p>
            </div>
        );
    }

    // Empty state
    if (!restaurants || restaurants.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 px-4">
                <div className="w-16 h-16 rounded-full bg-surface-100 flex items-center justify-center mb-4">
                    <UtensilsCrossed className="w-8 h-8 text-surface-400" />
                </div>
                <h3 className="text-lg font-semibold text-surface-800 mb-1">
                    ไม่พบร้านอาหาร
                </h3>
                <p className="text-sm text-surface-500 text-center max-w-sm">
                    ลองค้นหาด้วยคำค้นหาอื่น เช่น "บางซื่อ", "จตุจักร", "Thai", "Café"
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-3 restaurant-list">
            {restaurants.map((restaurant, index) => (
                <RestaurantCard
                    key={restaurant._id}
                    restaurant={restaurant}
                    index={index}
                    isSelected={selectedId === restaurant._id}
                    onClick={() => onSelect(restaurant)}
                />
            ))}
        </div>
    );
}
