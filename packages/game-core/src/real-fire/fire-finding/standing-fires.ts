/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { CANDLE, FORGE, HEARTH } from '../real-fire.constants';
import { CANDLES, COAL_FIRES, TONES } from './standing-fires.constants';
import type { StandingFire } from './standing-fires.type';

const hearth = ({ left, top }: RoomLight): StandingFire =>
  ({ ...TONES, beat: `${String(left + 16)},${String(top + 36)}`, x: left + 16, y: top + 28, way: 'up', shape: HEARTH, boxes: [[left + 9, top + 13, left + 23, top + 30]], bed: [left + 10, top + 23, left + 22, top + 30], foot: top });

const forge = ({ x, y, top }: RoomLight): StandingFire[] => COAL_FIRES.map(([across, down]) =>
  ({ ...TONES, beat: `${String(x)},${String(y)}`, x: x + across, y: y + down, way: 'up', shape: FORGE, boxes: [[x - 8, y - 22, x + 8, y + down + 2]], bed: null, foot: top }));

const candle = ([x, y]: readonly [x: number, y: number]): StandingFire =>
  ({ ...TONES, beat: `${String(x)},${String(y)}`, x, y, way: 'up', shape: CANDLE, boxes: [[x - 3, y - 8, x + 3, y]], bed: null, foot: y });

const standingFires = (room: number, lights: readonly RoomLight[]): StandingFire[] => [
  ...lights.filter(({ drawing }) => drawing.id === 'hearth').map(hearth),
  ...lights.filter(({ kind }) => kind === 'furnace').flatMap(forge),
  ...(CANDLES.get(room) ?? []).map(candle),
];

export { standingFires };
