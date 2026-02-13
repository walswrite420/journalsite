import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility for merging tailwind classes efficiently
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Application route constants
 */
export const ROUTE_PATHS = {
  HOME: "/",
  POETRY: "/poetry",
  THOUGHTS: "/thoughts",
  ABOUT: "/about",
} as const;

/**
 * Structure for poetry entries
 */
export interface Poem {
  id: string;
  title: string;
  content: string;
  date: string;
  mood: string;
  tags: string[];
}

/**
 * Structure for stream-of-consciousness thoughts
 */
export interface Thought {
  id: string;
  content: string;
  timestamp: string;
  location?: string;
}

/**
 * Formats a date string into a readable literary format
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Formats a timestamp for the typewriter aesthetic in thoughts
 */
export function formatTimestamp(dateString: string): string {
  const date = new Date(dateString);
  const time = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const day = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return `${time} — ${day}`;
}
