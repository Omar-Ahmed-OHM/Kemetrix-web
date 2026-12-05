export type SectorId = "food" | "fashion" | "market" | "factory";

export type AccentKey = "indigo" | "midnight" | "teal" | "amber" | "rose";

export type SectorFeatureId = "qr" | "zones" | "sizes" | "guide" | "weight" | "slots" | "tiers" | "quotes";

export type CommonFeatureId =
  | "forecast"
  | "staff"
  | "monthly"
  | "pay"
  | "domain"
  | "wa"
  | "coupons"
  | "reports"
  | "app";

export type FeatureId = SectorFeatureId | CommonFeatureId;

export interface AccentColors {
  main: string;
  soft: string;
}

export interface SectorDefinition {
  id: SectorId;
  defaultAccent: AccentKey;
  featureIds: SectorFeatureId[];
  productTiles: [string, string];
}

export interface CommonFeatureDefinition {
  id: CommonFeatureId;
  defaultOn: boolean;
  hot?: boolean;
}

export interface FeatureRowModel {
  id: FeatureId;
  title: string;
  description: string;
  selected: boolean;
  hot?: boolean;
}
