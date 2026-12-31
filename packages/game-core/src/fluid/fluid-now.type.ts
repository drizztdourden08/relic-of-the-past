/* @layer bridge-wasm @kind types */
import type { FloorBelow } from './empty-hole/hole-renderer';
import type { OldPicture, PictureView } from './lit-cover/lit-cover.type';
import type { RoomBeside } from './room-beside.type';

interface FluidNow {
  parts: number;
  lands: readonly number[];
  rooms: readonly RoomBeside[];
  below: FloorBelow | null;
  isCovered: boolean;
  zoom: number | null;
  view: PictureView | null;
  old: OldPicture | null;
  hasLitCover: boolean;
}

export type { FluidNow };
