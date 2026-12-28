/* @layer shared-game @kind types */
import type { ScreenId } from '../types/ids';

type RoomPatchId = `patch-${string}`;

type DoorPiece = { doorType: number; side: 'south'; position: number; collision: 'keep' };

type RoomPatchRecord = { id: RoomPatchId; name: string; screen: ScreenId; pieces: DoorPiece[] };

export type { DoorPiece, RoomPatchId, RoomPatchRecord };
