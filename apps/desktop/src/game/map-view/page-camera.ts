/* @layer renderer-lib @kind logic */
import type { MapCamera } from '@app/compounds/HudMap';
import type { FloorPlan, PageWish } from './map-page.type';

const middle = (from: number, size: number): number => from + size / 2;

const held = (wish: number, from: number, size: number, zoom: number): number => {
  const half = size / 2 / zoom;
  return Math.min(from + size - half, Math.max(from + half, wish));
};

const pageCamera = ({ box, rooms }: FloorPlan, { room, zoom }: PageWish): MapCamera => {
  const at = rooms.find(({ id }) => id === room)?.box ?? box;
  return {
    x: held(middle(at.x, at.w), box.x, box.w, zoom), y: held(middle(at.y, at.h), box.y, box.h, zoom), zoom,
  };
};

export { pageCamera };
