import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

export function formatPrice(level) {
    return "฿".repeat(level || 1);
}

export function formatRating(rating) {
    return Number(rating || 0).toFixed(1);
}
