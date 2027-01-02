/* @layer bridge-wasm @kind logic */
import { DRAWINGS } from '../leaf-land';
import { EDGE_VIEW, LOOK, MAKE, PLACE_PARTS, SPEED_PARTS, TUMBLE } from './leaf-bodies.constants';
import type { BodyStore, LeafBody } from './leaf-bodies.type';

const nextDrawing = (drawing: number, { tumble, isTurning, isResting }: { tumble: number; isTurning: boolean; isResting: boolean }): number => {
  const { views } = DRAWINGS, view = isTurning ? Math.floor(tumble) % views : drawing % views;
  return Math.floor(drawing / views) * views + (isResting && view === EDGE_VIEW ? 0 : view);
};

const saveBody = ({ places, looks, speeds, makes, resting }: BodyStore, slot: number, body: LeafBody, { isResting, isAfloat }: { isResting: boolean; isAfloat: boolean }): void => {
  const place = slot * PLACE_PARTS, far = Math.hypot(body.across, body.down) + Math.abs(body.up);
  const tumble = body.tumble + far * (body.z > 0 ? TUMBLE.flying : TUMBLE.lying) * body.grip;
  places[place] = body.x;
  places[place + 1] = body.y;
  places[place + 2] = body.z;
  speeds.set(isResting ? [0, 0, 0] : [body.across, body.down, body.up], slot * SPEED_PARTS);
  makes[place + MAKE.tumble] = tumble % DRAWINGS.views;
  looks[place + LOOK.drawing] = nextDrawing(looks[place + LOOK.drawing] ?? 0, { tumble, isTurning: far > TUMBLE.from && !isAfloat, isResting });
  looks[place + LOOK.afloat] = isAfloat ? 1 : 0;
  looks[place + LOOK.resting] = isResting ? 1 : 0;
  resting[slot] = isResting ? 1 : 0;
};

export { saveBody };
