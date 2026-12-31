/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { CANDLE, FORGE, HEARTH } from '../real-fire.constants';
import { CANDLES, TONES } from './standing-fires.constants';
import type { StandingFire } from './standing-fires.type';

const hearth = ({ left, top }: RoomLight): StandingFire => ({
  ...TONES, beat: `${String(left + 16)},${String(top + 36)}`, x: left + 16, y: top + 28.6, way: 'up', shape: HEARTH,
  box: [left + 4, top + 21, left + 28, top + 34], bed: [left + 9, top + 23, left + 23, top + 30], slot: null, foot: top,
});

const forge = ({ x, y, top }: RoomLight): StandingFire => ({
  ...TONES, beat: `${String(x)},${String(y)}`, x, y, way: 'up', shape: FORGE, box: [x - 12, y - 30, x + 12, y + 18], bed: null, slot: null, foot: top,
});

const candle = ([x, y]: readonly [x: number, y: number]): StandingFire =>
  ({ ...TONES, beat: `${String(x)},${String(y)}`, x, y, way: 'up', shape: CANDLE, box: [x - 8, y - 14, x + 8, y + 6], bed: null, slot: null, foot: y });

const standingFires = (room: number, lights: readonly RoomLight[]): StandingFire[] => [
  ...lights.filter(({ drawing }) => drawing.id === 'hearth').map(hearth),
  ...lights.filter(({ kind }) => kind === 'furnace').map(forge),
  ...(CANDLES.get(room) ?? []).map(candle),
];

export { standingFires };
