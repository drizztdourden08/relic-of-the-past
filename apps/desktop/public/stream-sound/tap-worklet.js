const FULL_SCALE = 32767;

const CHANNELS = 2;

const RENDER_QUANTUM_FRAMES = 128;

const toSample = (value) => Math.round(Math.max(-1, Math.min(1, value)) * FULL_SCALE);

class StreamTap extends AudioWorkletProcessor {
  constructor({ processorOptions: { headerBytes, chunkFrames } }) {
    super();
    this.headerBytes = headerBytes;
    this.chunkFrames = chunkFrames;
    this.position = 0;
    this.isStopped = false;
    this.port.onmessage = ({ data }) => {
      if (data.stop) this.isStopped = true;
    };
    this.startChunk();
  }

  startChunk() {
    this.packet = new ArrayBuffer(this.headerBytes + this.chunkFrames * CHANNELS * Int16Array.BYTES_PER_ELEMENT);
    this.samples = new Int16Array(this.packet, this.headerBytes);
    this.filled = 0;
  }

  sendChunk() {
    const { packet, chunkFrames } = this;
    this.port.postMessage({ packet, position: this.position, sampleFrames: chunkFrames }, [packet]);
    this.position += chunkFrames;
    this.startChunk();
  }

  process([input]) {
    if (this.isStopped) return false;
    const left = input[0];
    const right = input[1] ?? left;
    const frames = left?.length ?? RENDER_QUANTUM_FRAMES;
    for (let frame = 0; frame < frames; frame += 1) {
      this.samples[this.filled * CHANNELS] = left ? toSample(left[frame]) : 0;
      this.samples[this.filled * CHANNELS + 1] = right ? toSample(right[frame]) : 0;
      this.filled += 1;
      if (this.filled === this.chunkFrames) this.sendChunk();
    }
    return true;
  }
}

registerProcessor('rotp-stream-tap', StreamTap);
