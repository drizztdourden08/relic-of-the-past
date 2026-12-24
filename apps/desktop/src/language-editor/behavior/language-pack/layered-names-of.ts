/* @layer renderer-components @kind logic */
import { layerNames, nameCatalog } from '@rotp/languages';
import type { LanguageSet, NamePack } from '@rotp/languages';
import type { SetNames } from '@rotp/design/packs';
import type { LayeredNames, PackedName } from './language-pack.type';

const layeredNamesOf = (set: LanguageSet | null, names: SetNames, packs: NamePack[]): LayeredNames => {
  const packed = new Map<string, PackedName>();
  if (!set || packs.length === 0) return { names, shown: names, packed };
  const titles = new Map(packs.map((pack) => [pack.id, pack.title]));
  const index = new Map(names.index);
  const layered = layerNames({ catalog: nameCatalog.all(), set, packs });
  for (const [key, entry] of layered) {
    const [top] = entry.layers;
    if (top?.source.from !== 'pack') continue;
    packed.set(key, { text: top.value.base, title: titles.get(top.source.packId) ?? top.source.packId });
    if (!index.has(key)) index.set(key, entry);
  }
  if (packed.size === 0) return { names, shown: names, packed };
  return { names: { ...names, index }, shown: { ...names, index: layered }, packed };
};

export { layeredNamesOf };
