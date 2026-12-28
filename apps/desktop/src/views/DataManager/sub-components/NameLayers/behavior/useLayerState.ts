/* @layer renderer-components @kind hook */
import { useEffect, useState } from 'react';
import { layerReport, linkForPacks, packCoverage } from '@rotp/languages';
import type { NamePackSummary, PackCoverage } from '@rotp/languages';
import { loadSetFont } from '@app/language-editor/behavior/load-set-font';
import { playedLanguage } from '@app/profiles/played-language';
import { getLanguageSet } from '@app/storage/languages-store';
import { EMPTY_LAYER_STATE } from '../NameLayers.constants';
import type { LayerState } from '../NameLayers.type';
import { readPacks } from './read-packs';

const readState = async (language: string | undefined, order: readonly string[]): Promise<LayerState> => {
  const stored = await getLanguageSet(playedLanguage(language));
  if (!stored) return { ...EMPTY_LAYER_STATE, loading: false };
  const packs = await readPacks(order);
  const set = linkForPacks(stored, packs);
  const coverage: Record<string, PackCoverage> = {};
  for (const pack of packs) coverage[pack.id] = packCoverage(set, pack);
  const font = await loadSetFont(set.base);
  const report = font && packs.length > 0 ? layerReport(set, packs, font.metrics) : null;
  return { setName: set.name, setBase: set.base, report, coverage, loading: false };
};

const useLayerState = (language: string | undefined, order: readonly string[], packs: readonly NamePackSummary[]): LayerState => {
  const [state, setState] = useState<LayerState>(EMPTY_LAYER_STATE);
  const orderKey = order.join('\n');

  useEffect(() => {
    let live = true;
    setState((prev) => ({ ...prev, loading: true }));
    readState(language, orderKey === '' ? [] : orderKey.split('\n'))
      .then((next) => { if (live) setState(next); })
      .catch(() => { if (live) setState({ ...EMPTY_LAYER_STATE, loading: false }); });
    return () => { live = false; };
  }, [language, orderKey, packs]);

  return state;
};

export { useLayerState };
