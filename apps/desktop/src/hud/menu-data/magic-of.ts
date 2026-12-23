/* @layer renderer-hud @kind logic */
import { magicUseOf } from '@rotp/game-data';
import type { MagicLevel } from '@rotp/game-data';
import type { HudMenuEntry } from '@rotp/hud';
import { flag } from './flag';

const levelOf = (level: number): MagicLevel => {
  if (level >= 2) return 2;
  return level === 1 ? 1 : 0;
};

const magicOf = (id: string, level: number): HudMenuEntry['numbers'] => {
  const use = magicUseOf(id, levelOf(level));
  return { magic: use?.start ?? 0, magic_drain: flag(Boolean(use?.drain)) };
};

export { magicOf };
