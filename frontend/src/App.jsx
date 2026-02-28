import { useState } from 'react'
import { MapPin, Utensils, Map, List } from "lucide-react";
import { cn } from "./lib/utils";
import SearchBar from './components/SearchBar';
import RestaurantList from './components/RestaurantList';
import MapView from './components/MapView';
import { useRestaurants } from './hooks/useRestaurants';

function App() {
  const { data, loading, error, query, setQuery } =
    useRestaurants("Bang Sue");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [mobileView, setMobileView] = useState("list"); // 'list' | 'map'

  const handleSelect = (restaurant) => {
    setSelectedRestaurant(
      selectedRestaurant?._id === restaurant._id ? null : restaurant
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface-50 via-white to-brand-50/30">
      {/* ===== Header ===== */}
      <header className="sticky top-0 z-50 glass border-b border-surface-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-400 flex items-center justify-center shadow-lg shadow-brand-500/25">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text tracking-tight">
                  ZUPPORTS
                </h1>
                <p className="text-[10px] text-surface-400 font-medium tracking-widest uppercase -mt-0.5">
                  Restaurant Finder
                </p>
              </div>
            </div>

            {/* Mobile view toggle */}
            <div className="flex lg:hidden items-center bg-surface-100 rounded-xl p-1">
              <button
                onClick={() => setMobileView("list")}
                className={cn(
                  "p-2 rounded-lg transition-all",
                  mobileView === "list"
                    ? "bg-white text-brand-500 shadow-sm"
                    : "text-surface-400 hover:text-surface-600"
                )}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMobileView("map")}
                className={cn(
                  "p-2 rounded-lg transition-all",
                  mobileView === "map"
                    ? "bg-white text-brand-500 shadow-sm"
                    : "text-surface-400 hover:text-surface-600"
                )}
              >
                <Map className="w-4 h-4" />
              </button>
            </div>

            {/* Desktop nav info */}
            <div className="hidden lg:flex items-center gap-2 text-sm text-surface-500">
              <MapPin className="w-4 h-4 text-brand-400" />
              <span className="font-thai">กรุงเทพมหานคร</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-6">
          <SearchBar query={query} onSearch={setQuery} resultCount={data.length} loading={loading} />
        </div>

        {/* Restaurant List + Map */}
        <div className="flex gap-6 h-[calc(100vh-220px)] min-h-[500px]">
          <div
            className={cn(
              "lg:w-[420px] xl:w-[460px] flex-shrink-0 overflow-y-auto pr-2 restaurant-list",
              mobileView === "list" ? "block" : "hidden lg:block",
              "w-full lg:w-auto"
            )}
          >
            <RestaurantList
              restaurants={data}
              loading={loading}
              error={error}
              selectedId={selectedRestaurant?._id}
              onSelect={handleSelect}
            />
          </div>

          <div
            className={cn(
              "flex-1 rounded-2xl overflow-hidden shadow-lg border border-surface-200",
              mobileView === "map" ? "block" : "hidden lg:block",
              "w-full"
            )}
          >
            <MapView
              restaurants={data}
              selectedRestaurant={selectedRestaurant}
              onSelect={handleSelect}
              trigger={mobileView}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
