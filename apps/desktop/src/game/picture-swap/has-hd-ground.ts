/* @layer renderer-lib @kind logic */
import type { GameSettings } from '@rotp/features';

const hasHdGround = ({ hdGround, hdStone, hdWalls }: Pick<GameSettings, 'hdGround' | 'hdStone' | 'hdWalls'>): boolean => hdGround || hdStone || hdWalls;

export { hasHdGround };
