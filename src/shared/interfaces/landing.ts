import type { RefObject } from "react";
import type { AccentKey, FeatureRowModel, SectorId } from "./catalog";
import type { StoreSelection } from "./selection";

export interface SectorOption {
  id: SectorId;
  glyph: string;
  label: string;
  description: string;
  selected: boolean;
}

export interface AccentOption {
  key: AccentKey;
  label: string;
  color: string;
  selected: boolean;
}

export interface BuilderViewModel {
  sectorOptions: SectorOption[];
  sectorLabel: string;
  includedChips: string[];
  sectorRows: FeatureRowModel[];
  commonRows: FeatureRowModel[];
  storeName: string;
  storeNamePlaceholder: string;
  accentOptions: AccentOption[];
  accentLabel: string;
  selection: StoreSelection;
  selectSector: (id: SectorId) => void;
  toggleFeature: (id: FeatureRowModel["id"]) => void;
  setStoreName: (value: string) => void;
  selectAccent: (key: AccentKey) => void;
  commit: () => void;
}

export interface BuilderWizard {
  step: number;
  topRef: RefObject<HTMLDivElement | null>;
  isFirst: boolean;
  isLast: boolean;
  goTo: (step: number) => void;
  next: () => void;
  back: () => void;
}

export type StepCardTone = "indigo" | "mint" | "amber";

export interface HowStepStyle {
  numeral: string;
  tone: StepCardTone;
}

export interface WizardStepItem {
  label: string;
  meta?: string;
}
