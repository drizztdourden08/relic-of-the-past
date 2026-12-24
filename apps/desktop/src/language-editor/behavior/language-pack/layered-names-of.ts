/* @layer renderer-components @kind logic */
import { layerNames, nameCatalog } from '@rotp/languages';
import type { LanguageSet, NamePack } from '@rotp/languages';
import type { SetNames } from '@rotp/design/packs';
import type { LayeredNames, PackedName } from './language-pack.type';

const layeredNamesOf = (set: LanguageSet | null, names: SetNames, packs: NamePack[]): LayeredNames => {
  const packed = new Map<string, PackedName>();
  if (!set || packs.length === 0) return { names, packed };
  const titles = new Map(packs.map((pack) => [pack.id, pack.title]));
  const index = new Map(names.index);
  for (const [key, entry] of layerNames({ catalog: nameCatalog.all(), set, packs })) {
    const [top, below] = entry.layers;
    if (top?.source.from !== 'pack') continue;
    const text = below?.value.base === top.value.base ? top.value.forms?.menu ?? top.value.base : top.value.base;
    packed.set(key, { text, title: titles.get(top.source.packId) ?? top.source.packId });
    if (!index.has(key)) index.set(key, entry);
  }
  return { names: { ...names, index }, packed };
};

export { layeredNamesOf };
