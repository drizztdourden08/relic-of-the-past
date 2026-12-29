/* @layer renderer-app @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { LocationRecord, ScreenRecord } from '@rotp/game-data';
import type { HideRules } from '@rotp/play-modes';

type RuleGroup = 'round' | 'picture' | 'hider' | 'world' | 'points';

type RuleId =
  | 'next-hider' | 'rounds' | 'hide-seconds' | 'round-seconds'
  | 'picture' | 'around' | 'every' | 'steps' | 'first-size' | 'last-size'
  | 'found' | 'hider-moves' | 'enemies' | 'finder-points' | 'hider-points';

interface RuleChoice {
  id: RuleId;
  group: RuleGroup;
  values: readonly string[];
  tell: (rules: HideRules, t: I18n['t']) => string;
  read: (rules: HideRules) => string;
  write: (rules: HideRules, value: string) => HideRules;
}

type ToldProblem = 'no-game' | 'seed-in-play' | 'vanilla-safe' | 'timed-run' | 'bad-name';

interface LobbyWho {
  server: string;
  name: string;
}

interface HidingRegion {
  location: LocationRecord;
  world: ScreenRecord['world'];
}

export type { HidingRegion, LobbyWho, RuleChoice, RuleGroup, ToldProblem };
