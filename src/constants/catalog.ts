import type {
  AccentColors,
  AccentKey,
  CommonFeatureDefinition,
  FeatureId,
  SectorDefinition,
  SectorId,
} from "@/shared/interfaces";

export const SECTOR_IDS: SectorId[] = ["food", "fashion", "market", "factory"];

export const SECTORS: Record<SectorId, SectorDefinition> = {
  food: { id: "food", defaultAccent: "amber", featureIds: ["qr", "zones"], productTiles: ["#FBDDB0", "#F8D3C6"] },
  fashion: { id: "fashion", defaultAccent: "midnight", featureIds: ["sizes", "guide"], productTiles: ["#D9DCEB", "#C9D3F2"] },
  market: { id: "market", defaultAccent: "teal", featureIds: ["weight", "slots"], productTiles: ["#F8D0C8", "#E6EAF5"] },
  factory: { id: "factory", defaultAccent: "indigo", featureIds: ["tiers", "quotes"], productTiles: ["#D6EEF0", "#DDE0FF"] },
};

export const COMMON_FEATURES: CommonFeatureDefinition[] = [
  { id: "forecast", defaultOn: true, hot: true },
  { id: "staff", defaultOn: true },
  { id: "monthly", defaultOn: true },
  { id: "pay", defaultOn: false },
  { id: "domain", defaultOn: false },
  { id: "wa", defaultOn: false },
  { id: "coupons", defaultOn: false },
  { id: "reports", defaultOn: false },
  { id: "app", defaultOn: false },
];

export const ACCENT_KEYS: AccentKey[] = ["indigo", "midnight", "teal", "amber", "rose"];

export const ACCENTS: Record<AccentKey, AccentColors> = {
  indigo: { main: "#4F46E5", soft: "#E4E6FF" },
  midnight: { main: "#0B1026", soft: "#E3E5F0" },
  teal: { main: "#0F766E", soft: "#D3F2EC" },
  amber: { main: "#B45309", soft: "#FCE6BD" },
  rose: { main: "#BE123C", soft: "#FBDDE3" },
};

export const DEFAULT_SECTOR: SectorId = "food";

export const DEFAULT_SELECTED: Partial<Record<FeatureId, boolean>> = Object.fromEntries(
  COMMON_FEATURES.filter((f) => f.defaultOn).map((f) => [f.id, true]),
);

export const STORE_NAME_MAX = 26;

export function isSectorId(value: unknown): value is SectorId {
  return typeof value === "string" && (SECTOR_IDS as string[]).includes(value);
}

export function isAccentKey(value: unknown): value is AccentKey {
  return typeof value === "string" && (ACCENT_KEYS as string[]).includes(value);
}
