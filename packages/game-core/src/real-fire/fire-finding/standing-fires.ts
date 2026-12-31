/* @layer bridge-wasm @kind logic */
import type { RoomLight } from '@rotp/game-data';
import { CANDLE, FORGE, HEARTH } from '../real-fire.constants';
import type { FireSpot } from '../real-fire.type';
import { CANDLES, COAL_FIRES, FLAME_HOT, FLAME_WARM } from './standing-fires.constants';

type StandingFire = Omit<FireSpot, 'id'>;

const TONES = { hot: FLAME_HOT, warm: FLAME_WARM };

const hearth = ({ left, top }: RoomLight): StandingFire =>
  ({ ...TONES, beat: `${String(left + 16)},${String(top + 36)}`, x: left + 16, y: top + 29, way: 'up', shape: HEARTH, boxes: [[left + 9, top + 14, left + 23, top + 29]], bed: null, foot: top });

const forge = ({ x, y, top }: RoomLight): StandingFire[] => COAL_FIRES.map(([across, down]) =>
  ({ ...TONES, beat: `${String(x)},${String(y)}`, x: x + across, y: y + down, way: 'up', shape: FORGE, boxes: [[x - 8, y - 22, x + 8, y + down]], bed: null, foot: top }));

const candle = ([x, y]: readonly [x: number, y: number]): StandingFire =>
  ({ ...TONES, beat: `${String(x)},${String(y)}`, x, y, way: 'up', shape: CANDLE, boxes: [[x - 3, y - 8, x + 3, y]], bed: null, foot: y });

const standingFires = (room: number, lights: readonly RoomLight[]): StandingFire[] => [
  ...lights.filter(({ drawing }) => drawing.id === 'hearth').map(hearth),
  ...lights.filter(({ kind }) => kind === 'furnace').flatMap(forge),
  ...(CANDLES.get(room) ?? []).map(candle),
];

export { standingFires };
