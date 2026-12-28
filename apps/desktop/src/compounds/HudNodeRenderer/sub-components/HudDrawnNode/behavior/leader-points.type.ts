/* @layer renderer-hud @kind types */
import type { PlacedNode, Rect } from '@rotp/hud';
import type { PadSpot } from '@app/input/pad-art';
import type { HudControllerContent } from '../../../HudNodeRenderer.type';
import type { DrawnSurface, LinePoint } from '../HudDrawnNode.type';

interface LeaderArgs {
  placed: PlacedNode;
  nodes: readonly PlacedNode[];
  pad: PlacedNode;
  controller: HudControllerContent | undefined;
  dataScope: DrawnSurface['dataScope'];
}

interface PadFit { x: number; y: number; unit: number; left: number; right: number }

interface LeaderExit { x: number; level: number }

interface LeaderWay { side: number; toward: number }

interface LeaderRoom { side: number; room: number; others: readonly PadSpot[] }

interface Leader { id: string; start: LinePoint; end: LinePoint; level: number; toRight: boolean }

interface LeaderRoute { rect: Rect; spot: PadSpot; others: readonly PadSpot[]; fit: PadFit; id: string }

export type { Leader, LeaderArgs, LeaderExit, LeaderRoom, LeaderRoute, LeaderWay, PadFit };
