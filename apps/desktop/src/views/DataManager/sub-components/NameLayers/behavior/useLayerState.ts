/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { layerReport, packCoverage } from '@rotp/languages';
import type { PackCoverage, PackNames } from '@rotp/languages';
import { loadSetFont } from '@app/language-editor/behavior/load-set-font';
import { getLanguageSet } from '@app/storage/languages-store';
import { readNamesPack } from '@app/storage/names-packs-store';
import type { LayerState } from '../NameLayers.type';

const EMPTY: LayerState = { setName: null, report: null, coverage: {}, loading: true };

const readPacks = async (ids: readonly string[]): Promise<PackNames[]> => {
  const found = await Promise.all(ids.map((id) => readNamesPack(id).catch(() => null)));
  return found.flatMap((pack) => (pack ? [{ id: pack.id, declares: pack.declares, values: pack.values }] : []));
};

const readState = async (language: string | undefined, order: readonly string[]): Promise<LayerState> => {
  const set = await getLanguageSet(language ?? GAME_ROM_LANGUAGE);
  if (!set) return { ...EMPTY, loading: false };
  const packs = await readPacks(order);
  const coverage: Record<string, PackCoverage> = {};
  for (const pack of packs) coverage[pack.id] = packCoverage(set, pack);
  const font = await loadSetFont(set.base);
  const report = font && packs.length > 0 ? layerReport(set, packs, font.metrics) : null;
  return { setName: set.name, report, coverage, loading: false };
};

const useLayerState = (language: string | undefined, order: readonly string[]): LayerState => {
  const [state, setState] = useState<LayerState>(EMPTY);
  const orderKey = order.join('\n');

  useEffect(() => {
    let live = true;
    setState((prev) => ({ ...prev, loading: true }));
    readState(language, orderKey === '' ? [] : orderKey.split('\n'))
      .then((next) => { if (live) setState(next); })
      .catch(() => { if (live) setState({ ...EMPTY, loading: false }); });
    return () => { live = false; };
  }, [language, orderKey]);

  return state;
};

export { readPacks, useLayerState };
