"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "@/i18n";
import {
  ACCENT_KEYS,
  ACCENTS,
  COMMON_FEATURES,
  DEFAULT_SECTOR,
  DEFAULT_SELECTED,
  isSectorId,
  SECTOR_IDS,
  SECTORS,
  STORE_NAME_MAX,
} from "@/constants/catalog";
import { STORAGE_KEYS } from "@/constants/storage";
import { useSessionValue } from "@/shared/hooks";
import { chosenFeatureIds, resolvedAccentKey } from "@/utils/catalog";
import { interpolate } from "@/utils/interpolate";
import { parseSelection, saveSelection } from "@/utils/selection";
import type { BuilderState, BuilderViewModel, FeatureId, StoreSelection } from "@/shared/interfaces";

const INITIAL_STATE: BuilderState = {
  sector: DEFAULT_SECTOR,
  selected: DEFAULT_SELECTED,
  storeName: "",
  accent: null,
};

function restoreState(raw: string | null): BuilderState {
  const stored = parseSelection(raw);
  const next: BuilderState = stored
    ? {
        sector: stored.sector,
        selected: Object.fromEntries(stored.features.map((id) => [id, true])),
        storeName: stored.storeName,
        accent: stored.accent,
      }
    : { ...INITIAL_STATE };
  const param = new URLSearchParams(window.location.search).get("sector");
  if (isSectorId(param)) next.sector = param;
  return next;
}

export function useBuilder(): BuilderViewModel {
  const { t } = useTranslation();
  const raw = useSessionValue(STORAGE_KEYS.selection);
  const [state, setState] = useState<BuilderState>(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);

  if (!hydrated && raw !== undefined) {
    setHydrated(true);
    setState(restoreState(raw));
  }

  const selection: StoreSelection = useMemo(
    () => ({
      sector: state.sector,
      features: chosenFeatureIds(state.sector, state.selected),
      storeName: state.storeName,
      accent: state.accent,
    }),
    [state],
  );

  useEffect(() => {
    if (hydrated) saveSelection(selection);
  }, [hydrated, selection]);

  const selectSector = useCallback((sector: BuilderState["sector"]) => setState((s) => ({ ...s, sector })), []);
  const toggleFeature = useCallback(
    (id: FeatureId) => setState((s) => ({ ...s, selected: { ...s.selected, [id]: !s.selected[id] } })),
    [],
  );
  const setStoreName = useCallback(
    (value: string) => setState((s) => ({ ...s, storeName: value.slice(0, STORE_NAME_MAX) })),
    [],
  );
  const selectAccent = useCallback((accent: BuilderState["accent"]) => setState((s) => ({ ...s, accent })), []);
  const commit = useCallback(() => saveSelection(selection), [selection]);

  const sectorCopy = t.sectors[state.sector];
  const accentKey = resolvedAccentKey(state.sector, state.accent);

  return {
    sectorOptions: SECTOR_IDS.map((id) => ({
      id,
      glyph: t.sectors[id].glyph,
      label: t.sectors[id].label,
      description: t.sectors[id].desc,
      selected: id === state.sector,
    })),
    sectorLabel: sectorCopy.label,
    includedChips: t.builder.included.map((chip) => interpolate(chip, { short: sectorCopy.short })),
    sectorRows: SECTORS[state.sector].featureIds.map((id) => ({
      id,
      title: t.features[id].title,
      description: t.features[id].desc,
      selected: Boolean(state.selected[id]),
    })),
    commonRows: COMMON_FEATURES.map((f) => ({
      id: f.id,
      title: t.features[f.id].title,
      description: t.features[f.id].desc,
      selected: Boolean(state.selected[f.id]),
      hot: f.hot,
    })),
    storeName: state.storeName,
    storeNamePlaceholder: sectorCopy.sampleStore,
    accentOptions: ACCENT_KEYS.map((key) => ({
      key,
      label: t.accents[key],
      color: ACCENTS[key].main,
      selected: key === accentKey,
    })),
    accentLabel: t.accents[accentKey],
    selection,
    selectSector,
    toggleFeature,
    setStoreName,
    selectAccent,
    commit,
  };
}
