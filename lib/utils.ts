import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const colorVariants: Record<string, string[]> = {
  red: ['#fee2e2', '#fca5a5', '#f87171', '#ef4444', '#dc2626', '#b91c1c', '#991b1b', '#7f1d1d', '#450a0a'],
  orange: ['#fed7aa', '#fdba74', '#fb923c', '#f97316', '#ea580c', '#c2410c', '#9a3412', '#7c2d12', '#431407'],
  yellow: ['#fef3c7', '#fde68a', '#fcd34d', '#fbbf24', '#f59e0b', '#d97706', '#b45309', '#92400e', '#451a03'],
  green: ['#d1fae5', '#86efac', '#4ade80', '#22c55e', '#16a34a', '#15803d', '#166534', '#14532d', '#052e16'],
  blue: ['#dbeafe', '#93c5fd', '#60a5fa', '#3b82f6', '#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a', '#172554'],
  purple: ['#f3e8ff', '#d8b4fe', '#c084fc', '#a855f7', '#9333ea', '#7c3aed', '#6d28d9', '#5b21b6', '#2e1065'],
  pink: ['#fce7f3', '#fbcfe8', '#f9a8d4', '#f472b6', '#ec4899', '#db2777', '#be185d', '#9f1239', '#500724'],
  brown: ['#ddd6cc', '#c4b5a0', '#a8957b', '#8b7355', '#78350f', '#57534e', '#44403c', '#292524', '#1c1917'],
  gray: ['#f3f4f6', '#d1d5db', '#9ca3af', '#6b7280', '#4b5563', '#374151', '#1f2937', '#111827', '#030712'],
  white: ['#ffffff', '#fafafa', '#f5f5f5', '#f0f0f0', '#ebebeb', '#e0e0e0', '#d6d6d6', '#cccccc', '#c2c2c2'],
  black: ['#737373', '#525252', '#404040', '#262626', '#171717', '#0a0a0a', '#000000', '#000000', '#000000'],
};

export function getColorVariant(colorName: string): string {
  const normalizedColor = colorName.toLowerCase();
  const variants = colorVariants[normalizedColor];

  if (!variants) {
    // Return a default gray if color not found
    return '#e5e7eb';
  }

  // Return a random variant from the available options
  return variants[Math.floor(Math.random() * variants.length)];
}

export function getColorBackground(colorName: string): string {
  return getColorVariant(colorName);
}

export function getContrastTextColor(hexColor: string): string {
  // Convert hex to RGB
  const r = parseInt(hexColor.slice(1, 3), 16);
  const g = parseInt(hexColor.slice(3, 5), 16);
  const b = parseInt(hexColor.slice(5, 7), 16);

  // Calculate relative luminance
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  // Return white for dark colors, dark for light colors
  return luminance > 0.5 ? '#000000' : '#ffffff';
}
