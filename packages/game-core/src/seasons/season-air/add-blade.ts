/* @layer bridge-wasm @kind logic */
import type { Blade } from '../season-movers';
import { BLADE, BLADE_WAY, STILL } from './season-air.constants';
import type { Air, Offset } from './season-air.type';

const addBlade = (air: Air, { reach, angle, arc }: Blade, { across, down, square }: Offset, z: number): void => {
  const far = Math.sqrt(square) + STILL;
  if (far >= reach + BLADE.further || z >= BLADE.highest) return;
  const turn = Math.atan2(down, across) - angle;
  if (Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn))) >= arc / 2 + BLADE.slack) return;
  air.kick = BLADE.base + BLADE.near * (1 - far / (reach + BLADE.further + 1));
  air.kickX = across / far * BLADE_WAY.out - down / far * BLADE_WAY.turn;
  air.kickY = down / far * BLADE_WAY.outDown + across / far * BLADE_WAY.turnDown;
};

export { addBlade };
