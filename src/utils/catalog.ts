import { ACCENTS, COMMON_FEATURES, SECTORS } from "@/constants/catalog";
import type { AccentColors, AccentKey, Dictionary, FeatureId, SectorId, StoreSelection } from "@/shared/interfaces";

export function chosenFeatureIds(sector: SectorId, selected: Partial<Record<FeatureId, boolean>>): FeatureId[] {
  const ordered: FeatureId[] = [...SECTORS[sector].featureIds, ...COMMON_FEATURES.map((f) => f.id)];
  return ordered.filter((id) => selected[id]);
}
  
export function accentColorsFor(sector: SectorId, accent: AccentKey | null): AccentColors {
  return ACCENTS[accent ?? SECTORS[sector].defaultAccent];
}

export function resolvedAccentKey(sector: SectorId, accent: AccentKey | null): AccentKey {
  return accent ?? SECTORS[sector].defaultAccent;
}

export function describeSelection(selection: StoreSelection, t: Dictionary) {
  const sectorCopy = t.sectors[selection.sector];
  const displayName = selection.storeName.trim() || sectorCopy.sampleStore;
  return {
    sectorCopy,
    displayName,
    accent: accentColorsFor(selection.sector, selection.accent),
    featureTitles: selection.features.map((id) => t.features[id].title),
    count: selection.features.length + 1,
    productTiles: SECTORS[selection.sector].productTiles,
  };
}
