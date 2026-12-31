/* @layer renderer-app @kind entry */
const { AudioWorkletProcessor: Processor, registerProcessor: register, sampleRate: outputRate } = globalThis;

const HANDHELD_RATE = 10512;

const STEPS_PER_SIDE = 128;

const roughOf = (value) => Math.floor(Math.max(-1, Math.min(1, value)) * STEPS_PER_SIDE) / STEPS_PER_SIDE;

class RoughSound extends Processor {
  constructor() {
    super();
    this.phase = 0;
    this.held = [0, 0];
  }

  process([input], [output]) {
    const frames = output[0]?.length ?? 0;
    for (let frame = 0; frame < frames; frame++) {
      this.phase += HANDHELD_RATE;
      if (this.phase >= outputRate) {
        this.phase -= outputRate;
        this.held = output.map((_, side) => roughOf(input[side]?.[frame] ?? input[0]?.[frame] ?? 0));
      }
      output.forEach((channel, side) => { channel[frame] = this.held[side] ?? 0; });
    }
    return true;
  }
}

register('rough-sound', RoughSound);
