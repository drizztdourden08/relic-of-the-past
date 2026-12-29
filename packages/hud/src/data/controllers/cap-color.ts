/* @layer shared-hud @kind logic */
import type { HudCap } from '../../types/hud-cap';
import type { HudControllerKind } from '../../types/hud-controls';
import type { Paint } from '../../types/hud-value';
import { CONTROLLER_MAPS } from './controllers.constants';

const capColor = ({ color, colors = [] }: HudCap, kind: HudControllerKind, at: string | null): Paint => {
  const own = colors.find((one) => one.on === kind && one.at === at)?.color;
  const { rest, ...known } = CONTROLLER_MAPS[kind].colors;
  return color ?? own ?? (at === null ? undefined : (known as Partial<Record<string, string>>)[at]) ?? rest;
};

export { capColor };
