"use client";

import { create } from "zustand";

interface UIState {
  isMenuOpen: boolean;
  isSearchOpen: boolean;
  lightsOn: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  toggleLights: () => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  isMenuOpen: false,
  isSearchOpen: false,
  lightsOn: false,
  openMenu: () => set({ isMenuOpen: true }),
  closeMenu: () => set({ isMenuOpen: false }),
  openSearch: () => set({ isSearchOpen: true }),
  closeSearch: () => set({ isSearchOpen: false }),
  toggleLights: () => set({ lightsOn: !get().lightsOn }),
}));
