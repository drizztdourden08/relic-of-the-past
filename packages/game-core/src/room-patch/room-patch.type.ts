/* @layer bridge-wasm @kind types */
type RoomPatchPiece = { room: number; side: 'south'; position: number; doorType: number };

type RoomPatchProblem = 'unknown-screen' | 'too-many-pieces' | 'bad-piece' | 'refused';

type RoomPatchProbe = { pieces: number; uploads: number; gateOpen: boolean; roomPatched: boolean };

export type { RoomPatchPiece, RoomPatchProbe, RoomPatchProblem };
