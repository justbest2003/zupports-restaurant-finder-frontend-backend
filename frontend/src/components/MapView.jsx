import { useEffect, useRef } from "react";
import { renderToString } from "react-dom/server";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { formatRating, formatPrice } from "../lib/utils";
import { Star, MapPin, MapPinned } from "lucide-react";

// Custom Icon
const createIcon = (isSelected) => {
    const iconHtml = renderToString(<MapPin color="white" size={isSelected ? 16 : 12} strokeWidth={2.5} />);
    return L.divIcon({
        className: "custom-marker",
        html: `
      <div style="
        width: ${isSelected ? "36px" : "28px"};
        height: ${isSelected ? "36px" : "28px"};
        background: ${isSelected ? "linear-gradient(135deg, #f84736, #ff6f61)" : "linear-gradient(135deg, #3b82f6, #60a5fa)"};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        ${iconHtml}
      </div>
    `,
        iconAnchor: [isSelected ? 18 : 14, isSelected ? 36 : 28],
        popupAnchor: [0, isSelected ? -38 : -30],
    });
};


// Control map bounds
function FitBounds({ restaurants, selectedRestaurant, trigger }) {
    const map = useMap();

    useEffect(() => {
        // Wait for CSS display classes to apply
        const timer = setTimeout(() => {
            const isHidden = map._container.clientWidth === 0 || map._container.clientHeight === 0;
            if (isHidden) return; // Fix Invalid LatLng crash on hidden maps

            map.invalidateSize(); // Fix gray tiles when map is shown again

            if (selectedRestaurant) {
                map.flyTo([selectedRestaurant.lat, selectedRestaurant.lng], 16, {
                    duration: 0.8,
                });
            } else if (restaurants.length > 0) {
                const bounds = L.latLngBounds(
                    restaurants.map((r) => [r.lat, r.lng])
                );
                map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
            }
        }, 50);

        return () => clearTimeout(timer);
    }, [restaurants, selectedRestaurant, map, trigger]);

    return null;
}

export default function MapView({ restaurants, selectedRestaurant, onSelect, trigger }) {
    const defaultCenter = [13.82, 100.53]; // Bang Sue center
    const markersRef = useRef({});

    // Open popup when restaurant is selected
    useEffect(() => {
        if (selectedRestaurant && markersRef.current[selectedRestaurant._id]) {
            markersRef.current[selectedRestaurant._id].openPopup();
        }
    }, [selectedRestaurant]);

    if (!restaurants || restaurants.length === 0) {
        return (
            <div className="w-full h-full rounded-2xl bg-surface-100 flex items-center justify-center">
                <div className="text-center flex flex-col items-center justify-center gap-2">
                    <MapPinned className="h-10 w-10 text-brand-500" />
                    <p className="text-sm text-surface-500">ค้นหาเพื่อแสดงแผนที่</p>
                </div>
            </div>
        );
    }

    return (
        <MapContainer
            center={defaultCenter}
            zoom={14}
            className="w-full h-full rounded-2xl"
            zoomControl={false}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <FitBounds
                restaurants={restaurants}
                selectedRestaurant={selectedRestaurant}
                trigger={trigger}
            />

            {restaurants.map((restaurant) => (
                <Marker
                    key={restaurant._id}
                    position={[restaurant.lat, restaurant.lng]}
                    icon={createIcon(selectedRestaurant?._id === restaurant._id)}
                    ref={(ref) => {
                        if (ref) markersRef.current[restaurant._id] = ref;
                    }}
                    eventHandlers={{
                        click: () => onSelect(restaurant),
                    }}
                >
                    <Popup>
                        <div className="min-w-[180px]">
                            <div className="popup-name">{restaurant.name}</div>
                            <div className="popup-category">
                                {restaurant.category} - {formatPrice(restaurant.priceLevel)}
                            </div>
                            <div className="popup-rating flex items-center gap-1">
                                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                                <span className="text-xs font-semibold text-surface-700">{formatRating(restaurant.rating)}</span>
                                <span className="text-xs text-surface-400">({restaurant.reviewCount} รีวิว)</span>
                            </div>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
