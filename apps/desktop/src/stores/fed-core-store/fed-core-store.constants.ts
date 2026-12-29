/* @layer renderer-stores @kind constants */
import { DEFAULT_PROGRESS } from '@rotp/game-data';
import { BUILT_IN_GLYPH_PACKS } from '@rotp/input-mapping';
import type { FedCore } from './fed-core-store.type';

const NOTHING_FED: FedCore = {
  extraArmorPct: 0,
  menuState: 0,
  wantedItem: 0,
  ownedMax: { sword: 0, shield: 0, mail: 0, bow: 0, gloves: 0, boomerang: 0 },
  prizeShuffle: false,
  isTrueQuarter: false,
  playMinutes: 0,
  mushroomHeld: false,
  acquired: [],
  viewport: null,
  title: null,
  progress: DEFAULT_PROGRESS,
  menu: null,
  quick: null,
  family: null,
  controllerKind: null,
  buttons: [],
  functions: [],
  hero: null,
  pauseNames: null,
  glyphPacks: BUILT_IN_GLYPH_PACKS,
  lettersKey: '',
  captureFrame: () => Promise.resolve(null),
};

export { NOTHING_FED };
