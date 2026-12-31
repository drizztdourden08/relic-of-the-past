/* @layer shared-types @kind types */
import type { GameplaySettings } from '../settings/gameplay-settings.type';

type GbaGroup = 'quest' | 'places' | 'items' | 'world' | 'enemies' | 'picture' | 'menus' | 'text' | 'sound' | 'saving';

type GbaNeed = 'nothing' | 'cartridge' | 'palace';

type GbaSeedRole = 'none' | 'free' | 'seed';

type GbaStore = 'gbaRules' | 'gbaLook' | 'gbaSounds';

type GbaValue = boolean | string | readonly string[];

type GbaValues = Readonly<Record<string, GbaValue | undefined>>;

type GbaSettings = Record<GbaStore, GbaValues>;

type SharedGbaKey = keyof Pick<
  GameplaySettings,
  'extraDungeon' | 'breakPotsWithSword' | 'collectItemsWithSword' | 'allowDiving' | 'showMaxItemsInYellow' | 'skipIntroOnKeypress'
>;

type GbaControl =
  | { kind: 'switch' }
  | { kind: 'choice'; of: readonly [off: string, ...rest: string[]]; cartridge: string }
  | { kind: 'tiers'; of: readonly string[]; cartridge: readonly string[] };

type GbaHome =
  | { in: GbaStore }
  | { shared: SharedGbaKey }
  | { fix: string };

interface GbaEntry {
  id: string;
  group: GbaGroup;
  needs: GbaNeed;
  seeds: GbaSeedRole;
  control: GbaControl;
  home: GbaHome;
  slot: number | null;
  isBuilt: boolean;
}

interface GbaCompanion {
  id: string;
  value: GbaValue;
  brings: string;
  as: GbaValue;
}

type GbaPreset = 'original' | 'cartridge' | 'everything';

export type {
  GbaCompanion, GbaControl, GbaEntry, GbaGroup, GbaHome, GbaNeed, GbaPreset, GbaSeedRole, GbaSettings, GbaStore, GbaValue, GbaValues, SharedGbaKey,
};
