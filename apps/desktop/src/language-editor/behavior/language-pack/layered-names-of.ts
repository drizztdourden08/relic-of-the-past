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
    const [top, below] = entry.layers;
    if (top?.source.from !== 'pack') continue;
    const text = below?.value.base === top.value.base ? top.value.forms?.menu ?? top.value.base : top.value.base;
    packed.set(key, { text, title: titles.get(top.source.packId) ?? top.source.packId });
    if (!index.has(key)) index.set(key, entry);
  }
  if (packed.size === 0) return { names, shown: names, packed };
  return { names: { ...names, index }, shown: { ...names, index: layered }, packed };
};

export { layeredNamesOf };
