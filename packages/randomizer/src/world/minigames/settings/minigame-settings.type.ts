/* @layer shared-game @kind types */
import type { SettingShares } from '../../setting-pattern';
import type { ArcheryGoal } from '../archery/archery-goal-of';
import type { MazeSettings } from '../maze';
import type { MinigameId, PriceSetting, WinSetting } from '../minigame.type';

type ListGameId = Exclude<MinigameId, 'archery'>;

interface ListGameSettings {
  win: WinSetting;
  contents: SettingShares;
  chests: number;
  seconds: number;
}

interface ArcherySettings {
  goals: readonly ArcheryGoal[];
  shots: number;
  good: number;
  bad: number;
  speed: number;
  pays: readonly number[];
}

/** What the player set, without the games that stay as they are. */
interface MinigameSettings {
  lists: Readonly<Partial<Record<ListGameId, ListGameSettings>>>;
  prices: Readonly<Partial<Record<MinigameId, PriceSetting>>>;
  archery?: ArcherySettings;
  maze?: MazeSettings;
}

export type { ArcherySettings, ListGameId, ListGameSettings, MinigameSettings };
