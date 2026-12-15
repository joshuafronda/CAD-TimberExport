import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** A URL parameter given twice (?q=a&q=b) arrives as a list; use the first one. */
export function firstParam(value?: string | string[]): string {
  const first = Array.isArray(value) ? value[0] : value
  return first ?? ""
}
