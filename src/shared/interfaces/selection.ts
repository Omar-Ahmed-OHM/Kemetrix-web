import type { AccentKey, FeatureId, SectorId } from "./catalog";

export interface BuilderState {
  sector: SectorId;
  selected: Partial<Record<FeatureId, boolean>>;
  storeName: string;
  accent: AccentKey | null;
}

export interface StoreSelection {
  sector: SectorId;
  features: FeatureId[];
  storeName: string;
  accent: AccentKey | null;
}
