import { Platform, type ImageSourcePropType } from "react-native";

export const COLORS = {
  ink: "#080A12",
  panel: "#121625",
  panelRaised: "#1A2032",
  violet: "#7B61FF",
  violetSoft: "#C4B9FF",
  mint: "#46E0B0",
  amber: "#FFC86B",
  coral: "#FF7895",
  cyan: "#53D9F6",
  text: "#F7F8FF",
  muted: "#9FA8BE",
  dim: "#66708A",
  line: "#283149",
  white: "#FFFFFF",
} as const;

export type CasinoCategory = "crash" | "slots" | "fishing" | "table";

export type CasinoGame = {
  id: string;
  name: string;
  category: CasinoCategory;
  accent: string;
  banner: ImageSourcePropType;
  icon: string;
  description: string;
  players: string;
  badge?: string;
};

function bannerSource(local: number, previewPath: string): ImageSourcePropType {
  return Platform.OS === "web" ? { uri: previewPath } : local;
}

export const CATEGORY_META: Record<CasinoCategory, { label: string; shortLabel: string; icon: string; accent: string; description: string; banner: ImageSourcePropType }> = {
  crash: { label: "Live Multiplier Crash", shortLabel: "Crash", icon: "trending-up-outline", accent: COLORS.coral, description: "Watch the curve rise in a simulated live room.", banner: bannerSource(require("../assets/images/banner-crash.jpg"), "/manus-storage/async-images/W0MDuy846upXsaOdO0D4RG/image-1.webp") },
  slots: { label: "Slot Machines & Lucky Reels", shortLabel: "Slots", icon: "grid-outline", accent: COLORS.violetSoft, description: "Spin polished demo reels with virtual points.", banner: bannerSource(require("../assets/images/banner-slots.jpg"), "/manus-storage/async-images/W0MDuy846upXsaOdO0D4RG/image-2.webp") },
  fishing: { label: "Fishing & Arcade", shortLabel: "Arcade", icon: "fish-outline", accent: COLORS.cyan, description: "Fast arcade rounds with no real-world stakes.", banner: bannerSource(require("../assets/images/banner-fishing.jpg"), "/manus-storage/async-images/W0MDuy846upXsaOdO0D4RG/image-3.webp") },
  table: { label: "Spin Wheel & Table", shortLabel: "Table", icon: "disc-outline", accent: COLORS.amber, description: "Classic table-style demos and fortune wheels.", banner: bannerSource(require("../assets/images/banner-table.jpg"), "/manus-storage/async-images/W0MDuy846upXsaOdO0D4RG/image-4.webp") },
};

const seeds: Record<CasinoCategory, string[]> = {
  crash: ["Orbit Rush", "Rocket Rise", "Neon Climb", "Skyline Multiplier", "Solar Lift", "Pulse Flight", "Meteor Run", "Velocity Vault"],
  slots: ["Royal Reels", "Golden Lanterns", "Lucky Dynasty", "Moonlit Fruits", "Crystal Palace", "Jade Fortune", "Pixel Jackpot", "Midnight Bells"],
  fishing: ["Deep Sea Dash", "Reef Raiders", "Harbor Hunter", "Ocean Quest", "Angler Arena", "Coral Catch", "River Rush", "Tide Blaster"],
  table: ["Prism Wheel", "Royal Cards", "Fortune Flip", "Crown Roulette", "Dragon Dice", "Golden Blackjack", "Mystic Spin", "Classic 21"],
};

const icons: Record<CasinoCategory, string> = {
  crash: "trending-up-outline",
  slots: "sparkles-outline",
  fishing: "fish-outline",
  table: "disc-outline",
};

const accents: Record<CasinoCategory, string[]> = {
  crash: [COLORS.coral, "#FFAA65", "#FF5D8F", COLORS.violet],
  slots: [COLORS.violetSoft, COLORS.violet, "#E87BFF", "#8B9BFF"],
  fishing: [COLORS.cyan, COLORS.mint, "#4CA8FF", "#70E7CF"],
  table: [COLORS.amber, "#FF9C65", "#F7D86B", COLORS.coral],
};

export const GAMES: CasinoGame[] = (Object.keys(seeds) as CasinoCategory[]).flatMap((category) =>
  Array.from({ length: 250 }, (_, index) => {
    const seed = seeds[category][index % seeds[category].length];
    const suffix = Math.floor(index / seeds[category].length) + 1;
    return {
      id: `${category}-${index + 1}`,
      name: `${seed} ${suffix.toString().padStart(2, "0")}`,
      category,
      accent: accents[category][index % accents[category].length],
      banner: CATEGORY_META[category].banner,
      icon: icons[category],
      description: CATEGORY_META[category].description,
      players: `${(1.2 + ((index * 7) % 84) / 10).toFixed(1)}k playing`,
      badge: index % 9 === 0 ? "HOT" : index % 13 === 0 ? "NEW" : undefined,
    } satisfies CasinoGame;
  }),
);

export const FEATURED_GAMES = [GAMES[0], GAMES[250], GAMES[500], GAMES[750], GAMES[9], GAMES[259]];

export const LIVE_ROOMS = [
  { name: "Orbit Rush", multiplier: "2.14x", trend: "rising", accent: COLORS.coral },
  { name: "Neon Climb", multiplier: "3.82x", trend: "rising", accent: COLORS.amber },
  { name: "Rocket Rise", multiplier: "5.14x", trend: "watching", accent: COLORS.cyan },
];

export const ACTIVITY = [
  { id: "a1", label: "Virtual points bonus", meta: "Starter balance", amount: "+1,000 VP", accent: COLORS.mint },
  { id: "a2", label: "Orbit Rush demo round", meta: "Virtual play only", amount: "−25 VP", accent: COLORS.coral },
  { id: "a3", label: "Royal Reels demo win", meta: "Simulated result", amount: "+80 VP", accent: COLORS.violetSoft },
];

export const DEFAULT_POINTS = 1000;

export function formatPoints(value: number) {
  return `${value.toLocaleString("en-US")} VP`;
}
