/* @layer renderer-app @kind logic */
import { buttonBit } from '@app/boot/input-script/button-bit';
import { BUTTON_NAMES } from '../dev-tools/dev-tools.constants';
import { holdWhileTime } from './hold-while-time';
import type { Pad } from './hand-play.type';
import type { PressPlay, PressRun } from './press-buttons.type';

const maskOf = (buttons: string): { mask: number; unknown: string[] } => {
  const names = buttons.split(/[\s,+]+/).filter((name) => name !== '');
  const bits = names.map((name) => ({ name, bit: buttonBit(name) }));
  return {
    mask: bits.reduce((mask, { bit }) => mask | (bit ?? 0), 0),
    unknown: bits.filter(({ bit }) => bit === null).map(({ name }) => name),
  };
};

const pressButtons = async (pad: Pad, buttons: string, { frames, then }: PressPlay): Promise<PressRun> => {
  const { mask, unknown } = maskOf(buttons);
  if (unknown.length > 0) return { error: `unknown button ${unknown.join(', ')}: use ${BUTTON_NAMES}` };
  const held = await holdWhileTime(pad, mask, frames);
  const idled = await holdWhileTime(pad, 0, then);
  return { mask, frames: held, idleFrames: idled, left: { frames: frames - held, then: then - idled } };
};

export { pressButtons };
