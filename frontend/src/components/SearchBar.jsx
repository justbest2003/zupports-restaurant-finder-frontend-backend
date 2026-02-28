import { useState, useRef, useEffect } from "react";
import { cn } from "../lib/utils"
import { X } from "lucide-react"

export default function SearchBar({ query, onSearch, loading, resultCount }) {
    const [value, setValue] = useState(query);
    const inputRef = useRef(null);

    useEffect(() => {
        setValue(query);
    }, [query]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (value.trim()) {
            onSearch(value.trim());
        }
    };

    const handleClear = () => {
        setValue("");
        onSearch(""); // Clear search query
        inputRef.current?.focus();
    };

    return (
        <div className="w-full">
            <form onSubmit={handleSubmit} className="relative">
                <div className="relative group">
                    <label className={cn(
                        "w-full input bg-white rounded-full border-2 border-gray-300 h-16",
                        "transition-all duration-300",
                        "focus-within:border-brand-400 focus-within:ring-4 focus-within:ring-brand-100"
                    )}>
                        <svg className="h-[1.5em] opacity-50 text-surface-900" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>

                        {/* Search Input */}
                        <input
                            ref={inputRef}
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            id="search"
                            type="text"
                            className="pr-20 text-black"
                            placeholder="ค้นหาร้านอาหาร... (เช่น บางซื่อ, จตุจักร, Thai, Café)"
                            autoComplete="off"
                        />
                    </label>

                    {/* Clear and Search */}
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        {value && (
                            <button
                                type="button"
                                onClick={handleClear}
                                className="p-2 rounded-xl text-surface-400 hover:text-surface-600 hover:bg-surface-100 transition-all"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                        <button
                            type="submit"
                            disabled={loading || !value.trim()}
                            className={cn(
                                "btn btn-ghost border-0 rounded-xl text-sm font-semibold",
                                "bg-gradient-to-r from-brand-500 to-brand-400",
                                "text-white shadow-sm",
                                "hover:from-brand-600 hover:to-brand-500",
                                "disabled:opacity-50 disabled:cursor-not-allowed",
                                "transition-all duration-300 active:scale-95"
                            )}
                        >
                            ค้นหา
                        </button>
                    </div>
                </div>
            </form>

            {!loading && resultCount !== undefined && (
                <div className="mt-3 flex items-center gap-2 px-1">
                    <span className="text-sm text-surface-500">
                        พบ <span className="font-semibold text-surface-700">{resultCount}</span> ร้านอาหาร
                    </span>
                </div>
            )}
        </div>

    )
}

