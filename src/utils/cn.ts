import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** shadcn/ui class combiner. Kept in utils so components.json aliases resolve. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
