/* @layer bridge-wasm @kind logic */
import { extractTarget } from '@rotp/asset-extraction';
import { loadRomFromBuffer } from '@rotp/asset-extraction/buffer';
import { defineStep } from './define-step';

const spriteTargetsStep = defineStep<'sprite-targets'>(({ targets }, { romBytes }) => {
  const rom = loadRomFromBuffer(Buffer.from(romBytes), true);
  return targets.map((target) => extractTarget(rom, target));
});

export { spriteTargetsStep };
