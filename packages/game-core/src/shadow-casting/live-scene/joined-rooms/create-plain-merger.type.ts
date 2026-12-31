/* @layer bridge-wasm @kind types */
import type { Rect } from '../../joined-land';
import type { FrameMask, PlainPicture } from '../../renderer';
import type { KeptRoom } from './joined-rooms.type';

type PlainMerger = (rooms: readonly KeptRoom[], mask: FrameMask, seen: Rect) => PlainPicture | null;

export type { PlainMerger };
