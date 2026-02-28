import { Star, MapPin, Phone, Clock } from "lucide-react";
import { cn, formatPrice, formatRating } from "../lib/utils";

const CATEGORY_COLORS = {
    Thai: "bg-amber-50 text-amber-700 border-amber-200",
    Isaan: "bg-orange-50 text-orange-700 border-orange-200",
    Japanese: "bg-rose-50 text-rose-700 border-rose-200",
    Korean: "bg-pink-50 text-pink-700 border-pink-200",
    Chinese: "bg-red-50 text-red-700 border-red-200",
    Vietnamese: "bg-lime-50 text-lime-700 border-lime-200",
    Italian: "bg-green-50 text-green-700 border-green-200",
    Western: "bg-blue-50 text-blue-700 border-blue-200",
    Halal: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Café: "bg-purple-50 text-purple-700 border-purple-200",
    Dessert: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
    Bakery: "bg-yellow-50 text-yellow-700 border-yellow-200",
};

export default function RestaurantCard({ restaurant, isSelected, onClick, index }) {
    const categoryColor = CATEGORY_COLORS[restaurant.category] || "bg-surface-50 text-surface-700 border-surface-200";

    return (
        <div
            onClick={onClick}
            className={cn(
                "card-hover cursor-pointer rounded-2xl border bg-white overflow-hidden",
                "animate-slide-up",
                isSelected
                    ? "border-brand-400 ring-2 ring-brand-100 shadow-lg"
                    : "border-surface-200 hover:border-surface-300"
            )}
            style={{ animationDelay: `${index * 60}ms`, animationFillMode: "both" }}
        >
            <div className="flex gap-4 p-4">
                {/* Image */}
                <div className="relative flex-shrink-0">
                    <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl object-cover"
                        loading="lazy"
                    />
                    {/* badge */}
                    <div
                        className={cn(
                            "absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold shadow-sm",
                            restaurant.openNow
                                ? "bg-emerald-500 text-white"
                                : "bg-surface-400 text-white"
                        )}
                    >
                        {restaurant.openNow ? "เปิด" : "ปิด"}
                    </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-surface-900 font-thai truncate text-base leading-tight">
                        {restaurant.name}
                    </h3>
                    <p className="text-xs text-surface-400 truncate mt-0.5">
                        {restaurant.nameEn}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                        <span
                            className={cn(
                                "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
                                categoryColor
                            )}
                        >
                            {restaurant.category}
                        </span>
                        <span className="text-xs font-medium text-surface-500">
                            {formatPrice(restaurant.priceLevel)}
                        </span>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1.5 mt-2">
                        <div className="flex items-center gap-0.5">
                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        </div>
                        <span className="text-xs font-semibold text-surface-700">
                            {formatRating(restaurant.rating)}
                        </span>
                        <span className="text-xs text-surface-400">
                            ({restaurant.reviewCount})
                        </span>
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-1 mt-2">
                        <MapPin className="w-3 h-3 text-surface-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-surface-500 line-clamp-1">
                            {restaurant.address}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Skeleton loader for Restaurant
export function RestaurantCardSkeleton() {
    return (
        <div className="rounded-2xl border border-surface-200 bg-white overflow-hidden p-4">
            <div className="flex gap-4">
                <div className="w-24 h-24 sm:w-28 sm:h-28 skeleton rounded-xl flex-shrink-0" />
                <div className="flex-1 space-y-2">
                    <div className="h-5 w-3/4 skeleton" />
                    <div className="h-3 w-1/2 skeleton" />
                    <div className="flex gap-2 mt-2">
                        <div className="h-5 w-16 skeleton rounded-full" />
                        <div className="h-5 w-10 skeleton rounded-full" />
                    </div>
                    <div className="h-3 w-2/3 skeleton mt-2" />
                    <div className="h-3 w-full skeleton mt-1" />
                </div>
            </div>
        </div>
    );
}
