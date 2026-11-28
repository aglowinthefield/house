// The standard shadcn `cn`. Consumers already have it at @/lib/utils; this copy serves the hub.
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
