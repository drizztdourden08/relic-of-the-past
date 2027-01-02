/* @layer shared-run @kind logic */
import type { NamedMod, NamedMods } from '../log/proof-mods.type';

const sortedText = (values: NamedMod['settings' | 'lines' | 'rooms' | 'people' | 'items']): string => JSON.stringify(Object.entries(values).sort(([one], [other]) => (one < other ? -1 : 1)));

const sameBytes = (one: Uint8Array, other: Uint8Array): boolean => one.length === other.length && one.every((byte, at) => byte === other[at]);

const sameMod = (one: NamedMod, other: NamedMod | undefined): boolean =>
  one.id === other?.id && one.version === other.version && sameBytes(one.code, other.code)
  && one.allowed.join() === other.allowed.join() && sortedText(one.settings) === sortedText(other.settings)
  && sortedText(one.lines) === sortedText(other.lines) && sortedText(one.rooms) === sortedText(other.rooms)
  && sortedText(one.people) === sortedText(other.people)
  && sortedText(one.items) === sortedText(other.items);

const sameMods = (one: NamedMods | null, other: NamedMods | null): boolean => {
  if (one === null || other === null) return one === other;
  return one.engine === other.engine && one.seed === other.seed && one.list.length === other.list.length && one.list.every((mod, at) => sameMod(mod, other.list[at]));
};

export { sameMods };
