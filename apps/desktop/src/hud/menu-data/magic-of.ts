/* @layer renderer-hud @kind logic */
import { magicUseOf } from '@rotp/game-data';
import type { MagicLevel } from '@rotp/game-data';
import type { HudMenuEntry } from '@rotp/hud';
import { flag } from './flag';
import type { MenuGame } from './menu-data.type';

const levelOf = (level: number): MagicLevel => {
  if (level >= 2) return 2;
  return level === 1 ? 1 : 0;
};

const magicOf = (id: string, { hud, isTrueQuarter }: Pick<MenuGame, 'hud' | 'isTrueQuarter'>): HudMenuEntry['numbers'] => {
  const use = magicUseOf(id, levelOf(hud.magicLevel), isTrueQuarter);
  return { magic: use?.start ?? 0, magic_drain: flag(Boolean(use?.drain)) };
};

export { magicOf };
