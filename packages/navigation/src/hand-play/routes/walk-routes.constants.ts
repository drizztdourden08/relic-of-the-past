/* @layer bridge-wasm @kind constants */
import type { WalkEdgeKind } from '@rotp/game-core';
import type { WalkDirection } from '../hand-play.type';

const WALKS: readonly WalkDirection[] = ['up', 'down', 'left', 'right'];

const EDGE_COST: Readonly<Partial<Record<WalkEdgeKind, number>>> = { step: 1, stairs: 6, door: 10, hop: 60 };
const SWIM_COST = 2;
const UNROUTED = Number.POSITIVE_INFINITY;

const WAY_OUT_KINDS: readonly WalkEdgeKind[] = ['door', 'room', 'pit', 'edge', 'warp', 'other', 'leave'];

export { EDGE_COST, SWIM_COST, UNROUTED, WALKS, WAY_OUT_KINDS };
