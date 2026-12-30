/* @layer renderer-hud @kind logic */
import type { MapGrip, MapPanInput } from '../LayoutMenuView.type';
import { showsMap } from './shows-map';

const worldGrip = (world: MapPanInput['world']): MapGrip | null => {
  if (!world?.moves) return null;
  const { moves, marks, cursor } = world;
  const now = world.sight();
  const start = marks.find(({ kind }) => kind === 'hero') ?? now;
  return {
    tall: now.tall, moveBy: moves.moveBy, zoomBy: (factor) => moves.zoomBy(factor, cursor ?? now),
    steerBy: (x, y) => moves.steerBy(x, y, start),
  };
};

const floorGrip = (page: MapPanInput['page']): MapGrip | null => {
  const { view, moves } = page ?? {};
  if (!moves || !view?.box || !view.camera) return null;
  return { tall: view.box.h / view.camera.zoom, moveBy: moves.moveBy, zoomBy: (factor) => moves.zoomBy(factor) };
};

const mapGrip = ({ placed, page, world }: Pick<MapPanInput, 'page' | 'placed' | 'world'>): MapGrip | null => {
  if (placed.some((one) => showsMap(one, 'world'))) return worldGrip(world);
  return placed.some((one) => showsMap(one, 'floor')) ? floorGrip(page) : null;
};

export { mapGrip };
