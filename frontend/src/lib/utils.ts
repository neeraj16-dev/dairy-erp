import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Converts USD price to INR (1 USD = 83 INR)
 * and formats it with the ₹ symbol.
 */
export function convertUsdToInr(price: number): string {
  const inrPrice = price * 83;
  // Format with ₹ and no decimals (or up to 2 if fractional)
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(inrPrice);
}
