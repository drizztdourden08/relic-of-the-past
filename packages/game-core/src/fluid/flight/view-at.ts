/* @layer bridge-wasm @kind logic */
import type { Rect } from '../places/places.type';
import type { FlightFrame } from './flight.type';

const viewAt = ({ camera }: FlightFrame, { width, height }: Rect): Rect => ({ x: camera.x - width / 2, y: camera.y - height / 2, width, height });

export { viewAt };
