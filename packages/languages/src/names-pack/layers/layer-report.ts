/* @layer shared-storage @kind logic */
import type { GlyphMetrics, LanguageSet } from '../../messages';
import { fitSet, layerNames, nameCatalog, rulesFor } from '../../messages/names';
import type { PackNames } from '../../messages/names';
import type { LayerReport } from './layers.type';

const layerReport = (set: LanguageSet, packs: PackNames[], metrics: GlyphMetrics): LayerReport => {
  const index = layerNames({ catalog: nameCatalog.all(), set, packs });
  const results = fitSet(set, { index, rules: rulesFor(set.base), metrics, glossary: set.glossary });
  const report: LayerReport = { unchanged: 0, fits: 0, rewrapped: 0, fallback: 0, lines: [], fallbackNames: [] };
  const fallbackNames = new Set<string>();
  let changedLines = 0;

  for (const { where, status, names } of results) {
    if ('entryId' in where) changedLines += 1;
    if (status === 'fits') { report.fits += 1; continue; }
    if ('entryId' in where) report.lines.push(where.entryId);
    if (status === 'rewrapped') { report.rewrapped += 1; continue; }
    report.fallback += 1;
    for (const name of names) fallbackNames.add(name);
  }

  report.unchanged = Math.max(0, set.dialogue.length - changedLines);
  report.fallbackNames = [...fallbackNames].map((key) => index.get(key)?.declaration.label ?? key);
  return report;
};

export { layerReport };
