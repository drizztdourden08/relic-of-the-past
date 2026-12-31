/* @layer renderer-lib @kind logic */
import type { GameSettings } from '@rotp/features';

const hasHdGround = ({ hdGround, hdStone }: Pick<GameSettings, 'hdGround' | 'hdStone'>): boolean => hdGround || hdStone;

export { hasHdGround };
