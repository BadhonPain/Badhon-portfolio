export type ClassValue = string | false | null | undefined;

/**
 * Joins class names, skipping falsy values.
 * Keep this small and dependency-free for the design system foundation.
 */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
