/* @layer renderer-lib @kind logic */
import type { GameSettings } from '@rotp/features';

const pathOn = ({ pathOnClick, vanillaSafe }: Pick<GameSettings, 'pathOnClick' | 'vanillaSafe'>): boolean => pathOnClick && !vanillaSafe;

export { pathOn };
