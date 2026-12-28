/* @layer shared-game @kind logic */
import type { NameDeclaration, SetNameVariable } from '../../variables/types';
import { originalValue } from '../catalog/original-value';
import type { LanguageFamily } from '../grammar/grammar.type';
import { languageFamily } from '../grammar/language-family';
import { declarationOf } from './declaration-of';
import { filledNames } from './filled-names';
import type { NameEntry, NameIndex, NameLayer } from './name-index.type';
import type { LayerSet, NameLayers, PackNames } from './name-layers.type';
import type { PackColumn } from './pack-column.type';
import { packKeyFor } from './pack-key-for';
import { packValueOver } from './pack-value-over';

const columnsOf = (packs: PackNames[], set: LayerSet): PackColumn[] => (
  packs.flatMap((pack) => {
    const key = packKeyFor(pack.values, set);
    return key === null ? [] : [{ packId: pack.id, names: filledNames(pack.values[key] ?? {}) }];
  })
);

const packLayers = (columns: PackColumn[], key: string, below: NameLayer[]): NameLayer[] => {
  const layers: NameLayer[] = [];
  for (const { packId, names } of columns) {
    const stored = Object.hasOwn(names, key) ? names[key] : undefined;
    const value = stored ? packValueOver(stored, (layers[0] ?? below[0])?.value) : null;
    if (value) layers.unshift({ value, source: { from: 'pack', packId } });
  }
  return layers;
};

const entryOf = (
  declaration: NameDeclaration, row: SetNameVariable | undefined, columns: PackColumn[], family: LanguageFamily | null,
): NameEntry | null => {
  const original = originalValue(declaration.key, family);
  const baseline = row?.authored ?? original;
  const own: NameLayer[] = [
    ...(row ? [{ value: row.value, source: { from: 'set' } as const }] : []),
    ...(row?.authored ? [{ value: row.authored, source: { from: 'authored' } as const }] : []),
    ...(!row?.authored && original ? [{ value: original, source: { from: 'original' } as const }] : []),
  ];
  const layers = [...packLayers(columns, declaration.key, own), ...own];
  return layers.length === 0 ? null : { declaration, layers, baseline };
};

const layerNames = ({ catalog, set, packs }: NameLayers): NameIndex => {
  const family = languageFamily(set.base);
  const columns = columnsOf(packs, set);
  const rows = new Map((set.nameVariables ?? []).map((row) => [row.key, row]));
  const declarations = new Map<string, NameDeclaration>();
  for (const declaration of [...catalog, ...packs.flatMap((pack) => pack.declares)]) {
    if (!declarations.has(declaration.key)) declarations.set(declaration.key, declaration);
  }
  for (const row of rows.values()) declarations.set(row.key, declarationOf(row, declarations.get(row.key)));

  const index: NameIndex = new Map();
  for (const declaration of declarations.values()) {
    const entry = entryOf(declaration, rows.get(declaration.key), columns, family);
    if (entry) index.set(declaration.key, entry);
  }
  return index;
};

export { layerNames };
