/* @layer packages @kind types */
import type { RacePack, RaceSetup } from '@rotp/run-record';

type RaceRefusal =
  | { reason: 'other-game' }
  | { reason: 'app'; theirs: string; ours: string }
  | { reason: 'unreadable' }
  | { reason: 'rules' }
  | { reason: 'rom' }
  | { reason: 'palace' }
  | { reason: 'packs'; packs: readonly RacePack[] }
  | { reason: 'seed' };

interface RaceHere {
  app: string;
  romSha1: string;
  hasPalaceRom: boolean;
  needsPalaceRom: (race: Pick<RaceSetup, 'settings' | 'options'>) => boolean;
  hasPack: (pack: RacePack) => boolean;
  knowsSetting: (key: string) => boolean;
}

type RaceCheck = { ok: true; race: RaceSetup } | { ok: false; refusal: RaceRefusal };

type RaceReading = { race: RaceSetup } | { refusal: RaceRefusal };

export type { RaceCheck, RaceHere, RaceReading, RaceRefusal };
