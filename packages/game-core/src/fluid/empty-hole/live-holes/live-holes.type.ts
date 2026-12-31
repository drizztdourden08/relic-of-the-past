/* @layer bridge-wasm @kind types */
import type { CoreColors } from '../../../hd-water/live-water/live-water.type';
import type { CoreLightFrame, CoreRoom } from '../../../shadow-casting/core-frame';
import type { HoleRoom } from '../hole-mask';
import type { FloorBelow, HoleScene } from '../hole-renderer';

interface HoleLook {
  core: Pick<CoreLightFrame, 'isFresh' | 'mask' | 'room' | 'mainModule' | 'submodule'>;
  colors: Pick<CoreColors, 'brightness' | 'palette'>;
  left: number;
  top: number;
  time: number;
  drawnBox: HoleScene['drawnBox'];
  quarters: HoleScene['quarters'];
  below: FloorBelow | null;
}

interface KnownRoom {
  index: number;
  words: Uint16Array;
  holes: HoleRoom | null;
  brightest: number;
  pictures: number;
}

interface RoomView {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface LiveHoles {
  follow: (look: HoleLook) => HoleScene | null;
  hide: () => void;
  rest: () => void;
}

type RoomTiles = Pick<CoreRoom, 'index' | 'tiles'>;
type HoleRoomLight = Pick<CoreRoom, 'index' | 'isDark'>;

export type { HoleLook, HoleRoomLight, KnownRoom, LiveHoles, RoomTiles, RoomView };
