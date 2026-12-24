/* @layer renderer-components @kind logic */
import { layerNames, nameCatalog } from '@rotp/languages';
import type { LanguageSet, NameEntry, NamePack } from '@rotp/languages';
import type { SetNames } from '@rotp/design/packs';
import type { LayeredNames, PackedName } from './language-pack.type';

const packedNameOf = ({ layers }: NameEntry, titles: ReadonlyMap<string, string>): PackedName | null => {
  const [top, below] = layers;
  if (top?.source.from !== 'pack') return null;
  const { base, forms } = top.value;
  const { packId } = top.source;
  return { text: below?.value.base === base ? forms?.menu ?? base : base, title: titles.get(packId) ?? packId };
};

const layeredNamesOf = (set: LanguageSet | null, names: SetNames, packs: NamePack[]): LayeredNames => {
  const packed = new Map<string, PackedName>();
  if (!set || packs.length === 0) return { names, shown: names, packed };
  const titles = new Map(packs.map((pack) => [pack.id, pack.title]));
  const index = new Map(names.index);
  const layered = layerNames({ catalog: nameCatalog.all(), set, packs });
  for (const [key, entry] of layered) {
    const name = packedNameOf(entry, titles);
    if (!name) continue;
    packed.set(key, name);
    if (!index.has(key)) index.set(key, entry);
  }
  if (packed.size === 0) return { names, shown: names, packed };
  return { names: { ...names, index }, shown: { ...names, index: layered }, packed };
};

export { layeredNamesOf };
