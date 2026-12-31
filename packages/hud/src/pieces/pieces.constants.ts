/* @layer shared-hud @kind constants */
import type { HudContainer } from '../types/hud-node';
import type { HudPieceSpot } from './piece.type';

const PIECES_SCREEN_ID = 'pieces-screen';

const SPOT_SIDES: Readonly<Record<HudPieceSpot, Pick<HudContainer, 'justifySelf' | 'alignSelf'>>> = {
  'top-left': { justifySelf: 'start', alignSelf: 'start' },
  top: { justifySelf: 'center', alignSelf: 'start' },
  'top-right': { justifySelf: 'end', alignSelf: 'start' },
  left: { justifySelf: 'start', alignSelf: 'center' },
  right: { justifySelf: 'end', alignSelf: 'center' },
  'bottom-left': { justifySelf: 'start', alignSelf: 'end' },
  bottom: { justifySelf: 'center', alignSelf: 'end' },
  'bottom-right': { justifySelf: 'end', alignSelf: 'end' },
};

export { PIECES_SCREEN_ID, SPOT_SIDES };
