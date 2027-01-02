/* @layer renderer-hud @kind logic */
import type { HudLayout } from '@rotp/hud';
import { DEATH_COLORS } from '../GameOverChoices.constants';

const deathColors = ({ palette = {} }: HudLayout): Record<string, string | undefined> => Object.fromEntries(
  Object.entries(DEATH_COLORS).map(([name, wanted]) => [name, wanted.map((color) => palette[color]).find((color) => color !== undefined)]),
);

export { deathColors };
