/* @layer renderer-app @kind entry */
const FULL_SCALE = 32767;

const CHANNELS = 2;

const RENDER_QUANTUM_FRAMES = 128;

const MS_PER_SECOND = 1000;

const CLOCK_CREEP_MS = 0.002;

const CLOCK_JUMP_MS = 100;

const toSample = (value) => Math.round(Math.max(-1, Math.min(1, value)) * FULL_SCALE);

class StreamTap extends AudioWorkletProcessor {
  constructor({ processorOptions: { header, at, chunkFrames, lagMs } }) {
    super();
    this.at = at;
    this.lagMs = lagMs;
    this.chunkFrames = chunkFrames;
    this.packet = new ArrayBuffer(header.byteLength + chunkFrames * CHANNELS * Int16Array.BYTES_PER_ELEMENT);
    new Uint8Array(this.packet).set(new Uint8Array(header));
    this.head = new DataView(this.packet, 0, header.byteLength);
    this.samples = new Int16Array(this.packet, header.byteLength);
    this.filled = 0;
    this.sequence = 0;
    this.epoch = Number.POSITIVE_INFINITY;
    this.out = null;
    this.isStopped = false;
    this.port.onmessage = ({ data }) => this.obey(data);
  }

  obey({ out, stop }) {
    if (out) this.out = out;
    if (!stop) return;
    this.isStopped = true;
    this.out?.close();
    this.out = null;
  }

  followClock() {
    const now = Date.now() - (currentFrame / sampleRate) * MS_PER_SECOND;
    this.epoch = now - this.epoch > CLOCK_JUMP_MS ? now : Math.min(this.epoch + CLOCK_CREEP_MS, now);
  }

  sendChunk(endFrame) {
    this.sequence += 1;
    this.head.setUint32(this.at.sequence, this.sequence, true);
    this.head.setFloat64(this.at.time, this.epoch + ((endFrame - this.chunkFrames) / sampleRate) * MS_PER_SECOND - this.lagMs, true);
    this.out?.postMessage(this.packet);
    this.filled = 0;
  }

  process([input]) {
    if (this.isStopped) return false;
    this.followClock();
    const left = input[0];
    const right = input[1] ?? left;
    const frames = left?.length ?? RENDER_QUANTUM_FRAMES;
    for (let frame = 0; frame < frames; frame += 1) {
      this.samples[this.filled * CHANNELS] = left ? toSample(left[frame]) : 0;
      this.samples[this.filled * CHANNELS + 1] = right ? toSample(right[frame]) : 0;
      this.filled += 1;
      if (this.filled === this.chunkFrames) this.sendChunk(currentFrame + frame + 1);
    }
    return true;
  }
}

registerProcessor('rotp-stream-tap', StreamTap);
