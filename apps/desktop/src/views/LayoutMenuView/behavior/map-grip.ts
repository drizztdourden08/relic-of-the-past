/* @layer renderer-hud @kind logic */
import type { MapGrip, MapPanInput } from '../LayoutMenuView.type';
import { showsMap } from './shows-map';

const mapGrip = ({ placed, page, world }: Pick<MapPanInput, 'page' | 'placed' | 'world'>): MapGrip | null => {
  if (world?.moves && placed.some((one) => showsMap(one, 'world'))) {
    const { moves, marks, cursor } = world;
    const now = world.sight();
    const start = marks.find(({ kind }) => kind === 'hero') ?? now;
    return {
      tall: now.tall, moveBy: moves.moveBy, zoomBy: (factor) => moves.zoomBy(factor, cursor ?? now),
      steerBy: (x, y) => moves.steerBy(x, y, start),
    };
  }
  const { view, moves } = page ?? {};
  if (!moves || !view?.box || !view.camera || !placed.some((one) => showsMap(one, 'floor'))) return null;
  return { tall: view.box.h / view.camera.zoom, moveBy: moves.moveBy, zoomBy: (factor) => moves.zoomBy(factor) };
};

export { mapGrip };
