/* @layer shared-run @kind types */
type RaceItems = 'original' | 'randomizer' | 'archipelago';

type RaceGroup = 'gameplay' | 'language' | 'picture' | 'hud' | 'sprite' | 'names' | 'music';

type RaceOptions = Readonly<Record<string, string | number | boolean>>;

interface RacePack {
  kind: RaceGroup;
  id: string;
  version: string;
}

interface RaceAllow {
  states: boolean;
  turbo: boolean;
  cheats: boolean;
  pause: boolean;
  /** A click in the tracker draws the way to a check. Races made before it have no such line: off. */
  path?: boolean;
}

interface RaceSetup {
  v: 1;
  name: string;
  app: string;
  romSha1: string;
  items: RaceItems;
  options: RaceOptions | null;
  hiddenSeed: string | null;
  placement: string | null;
  settings: Readonly<Record<string, unknown>>;
  ownGroups: readonly RaceGroup[];
  packs: readonly RacePack[];
  widgets: readonly string[];
  allow: RaceAllow;
}

type RaceSetupProblem = 'too-large' | 'not-json' | 'not-a-race' | 'newer-version' | 'bad-field';

type RaceSetupReading =
  | { ok: true; setup: RaceSetup }
  | { ok: false; problem: RaceSetupProblem; field: string | null };

interface RaceSurroundings {
  app: string;
  romSha1: string;
  placement?: string | null;
}

type RaceMismatch = 'app' | 'rom' | 'placement';

export type {
  RaceAllow, RaceGroup, RaceItems, RaceMismatch, RaceOptions, RacePack, RaceSetup, RaceSetupProblem, RaceSetupReading, RaceSurroundings,
};
