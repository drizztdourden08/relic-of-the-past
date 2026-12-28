/* @layer renderer-lib @kind logic */
import type { StudioPack } from '@app/stores/sprite-studio-store';
import type { BxelSession } from './studio-bxel.type';

type Parts<T> = Record<string, T>;

type Taken = { cells: Parts<Uint8Array>; palettes: Parts<string[]> };

const only = <T>(parts: Parts<T>, keep: (id: string) => boolean): Parts<T> =>
  Object.fromEntries(Object.entries(parts).filter(([id]) => keep(id)));

const packWithBxel = (pack: StudioPack, { target, before, touched }: BxelSession, taken: Taken): StudioPack => {
  const now = pack.replacements.find((replacement) => replacement.target === target.id);
  const merged = <T>(mine: Parts<T> = {}, first: Parts<T> = {}, next: Parts<T>): Parts<T> =>
    ({ ...only(mine, (id) => !touched.has(id)), ...only(first, (id) => touched.has(id)), ...next });
  const cells = merged(now?.cells, before?.cells, taken.cells);
  const palettes = merged(now?.palettes, before?.palettes, taken.palettes);
  const others = pack.replacements.filter((replacement) => replacement.target !== target.id);
  const empty = Object.keys(cells).length === 0 && Object.keys(palettes).length === 0;
  return { ...pack, replacements: empty ? others : [...others, { target: target.id, cells, palettes }] };
};

export { packWithBxel };
