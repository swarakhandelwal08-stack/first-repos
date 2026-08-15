import type { Colour } from "@/lib/types";

// Central colour system. Products reference these by id via `colours.optionIds`.
// Add new house colours here and they become available across every PDP
// that allows colour customisation.
export const colours: Colour[] = [
  { id: "ivory", name: "Ivory", hex: "#F5EEE2" },
  { id: "terracotta", name: "Terracotta", hex: "#BD6A41" },
  { id: "sand", name: "Sand", hex: "#DCCEB0" },
  { id: "charcoal", name: "Charcoal", hex: "#3A2A1C" },
  { id: "sage", name: "Sage", hex: "#8A9878" },
  { id: "blush", name: "Blush", hex: "#D6B39E" },
  { id: "rust", name: "Rust", hex: "#8C4A2F" },
  { id: "clay", name: "Clay", hex: "#B08968" },
  { id: "olive", name: "Olive", hex: "#6E7248" },
  { id: "midnight", name: "Midnight", hex: "#22242E" },
  { id: "ochre", name: "Ochre", hex: "#C98A2C" },
  { id: "dusty-rose", name: "Dusty Rose", hex: "#C79A8B" },
];

export function getColourById(id: string): Colour | undefined {
  return colours.find((c) => c.id === id);
}
