/* @layer shared-game @kind logic */
import type { NameDeclaration, SetNameVariable } from '../../variables/types';
import { originalValue } from '../catalog/original-value';
import type { LanguageFamily } from '../grammar/grammar.type';
import { languageFamily } from '../grammar/language-family';
import type { NameEntry, NameIndex, NameLayer } from './name-index.type';
import type { NameLayers, PackNames } from './name-layers.type';

const declarationOf = (row: SetNameVariable): NameDeclaration => {
  const { key, category, label, origin, menuSlots, records, note } = row;
  return { key, category, label, origin, menuSlots, records, ...(note === undefined ? {} : { note }) };
};

const packLayers = (packs: PackNames[], family: LanguageFamily | null, key: string): NameLayer[] => {
  if (family === null) return [];
  const layers: NameLayer[] = [];
  for (const pack of packs) {
    const value = pack.values[family]?.[key];
    if (value) layers.unshift({ value, source: { from: 'pack', packId: pack.id } });
  }
  return layers;
};

const entryOf = (
  declaration: NameDeclaration, row: SetNameVariable | undefined, packs: PackNames[], family: LanguageFamily | null,
): NameEntry | null => {
  const original = originalValue(declaration.key, family);
  const baseline = row?.authored ?? original;
  const layers: NameLayer[] = [
    ...packLayers(packs, family, declaration.key),
    ...(row ? [{ value: row.value, source: { from: 'set' } as const }] : []),
    ...(row?.authored ? [{ value: row.authored, source: { from: 'authored' } as const }] : []),
    ...(!row?.authored && original ? [{ value: original, source: { from: 'original' } as const }] : []),
  ];
  return layers.length === 0 ? null : { declaration, layers, baseline };
};

const layerNames = ({ catalog, set, packs }: NameLayers): NameIndex => {
  const family = languageFamily(set.base);
  const rows = new Map((set.nameVariables ?? []).map((row) => [row.key, row]));
  const declarations = new Map<string, NameDeclaration>();
  for (const declaration of [...catalog, ...packs.flatMap((pack) => pack.declares)]) {
    if (!declarations.has(declaration.key)) declarations.set(declaration.key, declaration);
  }
  for (const row of rows.values()) declarations.set(row.key, declarationOf(row));

  const index: NameIndex = new Map();
  for (const declaration of declarations.values()) {
    const entry = entryOf(declaration, rows.get(declaration.key), packs, family);
    if (entry) index.set(declaration.key, entry);
  }
  return index;
};

export { layerNames };
