/* @layer shared-run @kind logic */
import type { NamedMod, NamedMods } from '../log/proof-mods.type';

const settingsText = (settings: NamedMod['settings']): string => JSON.stringify(Object.entries(settings).sort(([one], [other]) => (one < other ? -1 : 1)));

const sameBytes = (one: Uint8Array, other: Uint8Array): boolean => one.length === other.length && one.every((byte, at) => byte === other[at]);

const sameMod = (one: NamedMod, other: NamedMod | undefined): boolean =>
  other !== undefined && one.id === other.id && one.version === other.version && sameBytes(one.code, other.code)
  && one.allowed.join() === other.allowed.join() && settingsText(one.settings) === settingsText(other.settings);

const sameMods = (one: NamedMods | null, other: NamedMods | null): boolean => {
  if (one === null || other === null) return one === other;
  return one.engine === other.engine && one.seed === other.seed && one.list.length === other.list.length && one.list.every((mod, at) => sameMod(mod, other.list[at]));
};

export { sameMods };
