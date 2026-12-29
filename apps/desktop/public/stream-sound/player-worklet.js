/* @layer renderer-app @kind entry */
const FULL_SCALE = 32768;

const RING_SECONDS = 2;

const EXCESS_SECONDS = 0.08;

const FILL_SMOOTHING_SECONDS = 1;

const LOOP_RATE = 0.05;

const RATIO_LIMIT = 0.005;

const DRIFT_LIMIT = 0.001;

const STEADY_ERROR_SECONDS = 0.02;

const REPORT_SECONDS = 1;

const CUSHION_SECONDS = { step: 0.02, most: 0.12, ease: 0.001 };

const MILLION = 1e6;

const MS_PER_SECOND = 1000;

const AWAKE_LEVEL = 1e-7;

const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value));

class StreamPlayer extends AudioWorkletProcessor {
  constructor({ processorOptions: { targetMs, headerBytes } }) {
    super();
    this.headerBytes = headerBytes;
    this.endTime = 0;
    this.delays = { sum: 0, count: 0 };
    this.delayMs = null;
    this.size = Math.ceil(sampleRate * RING_SECONDS);
    this.ring = [new Float32Array(this.size), new Float32Array(this.size)];
    this.baseFrames = Math.round((targetMs / 1000) * sampleRate);
    this.targetFrames = this.baseFrames;
    this.cushion = 0;
    this.excessFrames = Math.round(EXCESS_SECONDS * sampleRate);
    this.readAt = 0;
    this.writeAt = 0;
    this.buffered = 0;
    this.isPlaying = false;
    this.isPaused = false;
    this.gain = 0;
    this.smoothFill = this.targetFrames;
    this.integral = 0;
    this.underruns = 0;
    this.sinceReport = 0;
    this.port.onmessage = ({ data: { feed } }) => {
      feed.onmessage = ({ data }) => this.take(data);
    };
  }

  take({ packet, sampleFrames, time }) {
    if (sampleFrames === 0) {
      this.isPaused = true;
      return;
    }
    this.isPaused = false;
    this.endTime = time + (sampleFrames / sampleRate) * MS_PER_SECOND;
    const samples = new Int16Array(packet, this.headerBytes, sampleFrames * 2);
    const [left, right] = this.ring;
    for (let frame = 0; frame < sampleFrames; frame += 1) {
      left[this.writeAt] = samples[frame * 2] / FULL_SCALE;
      right[this.writeAt] = samples[frame * 2 + 1] / FULL_SCALE;
      this.writeAt = (this.writeAt + 1) % this.size;
    }
    this.buffered = Math.min(this.size - 1, this.buffered + sampleFrames);
  }

  ratio(frames) {
    const seconds = frames / sampleRate;
    this.smoothFill += (this.buffered - this.smoothFill) * Math.min(1, seconds / FILL_SMOOTHING_SECONDS);
    const error = (this.smoothFill - this.targetFrames) / sampleRate;
    if (Math.abs(error) < STEADY_ERROR_SECONDS) this.integral = clamp(this.integral + LOOP_RATE * LOOP_RATE * error * seconds, DRIFT_LIMIT);
    return 1 + clamp(2 * LOOP_RATE * error + this.integral, RATIO_LIMIT);
  }

  skip(frames) {
    this.readAt = (this.readAt + frames) % this.size;
    this.buffered -= frames;
    this.smoothFill = this.targetFrames;
  }

  render(outputs, ratio, gainEnd) {
    const [left, right] = this.ring;
    const frames = outputs[0].length;
    const gainStep = (gainEnd - this.gain) / frames;
    for (let frame = 0; frame < frames; frame += 1) {
      const at = Math.floor(this.readAt);
      const next = (at + 1) % this.size;
      const part = this.readAt - at;
      this.gain += gainStep;
      outputs[0][frame] = (left[at] + (left[next] - left[at]) * part) * this.gain;
      outputs[1][frame] = (right[at] + (right[next] - right[at]) * part) * this.gain;
      this.readAt += ratio;
      if (this.readAt >= this.size) this.readAt -= this.size;
    }
    this.gain = gainEnd;
  }

  play(outputs) {
    const frames = outputs[0].length;
    const ratio = this.ratio(frames);
    const before = Math.floor(this.readAt);
    const isShort = this.buffered < 2 * (Math.ceil(frames * ratio) + 2);
    const isLong = this.buffered > this.targetFrames + this.excessFrames;
    this.render(outputs, ratio, isShort || isLong ? 0 : 1);
    this.buffered -= (Math.floor(this.readAt) - before + this.size) % this.size;
    this.delays.sum += Date.now() - this.endTime + (this.buffered / sampleRate) * MS_PER_SECOND;
    this.delays.count += 1;
    if (isShort) this.stall();
    if (isLong) this.skip(this.buffered - this.targetFrames);
  }

  stall() {
    this.isPlaying = false;
    this.smoothFill = this.targetFrames;
    if (this.isPaused) return;
    this.underruns += 1;
    this.setCushion(this.cushion + CUSHION_SECONDS.step);
  }

  setCushion(seconds) {
    this.cushion = Math.max(0, Math.min(CUSHION_SECONDS.most, seconds));
    this.targetFrames = this.baseFrames + Math.round(this.cushion * sampleRate);
  }

  report(frames) {
    this.sinceReport += frames;
    if (this.sinceReport < sampleRate * REPORT_SECONDS) return;
    this.sinceReport = 0;
    this.setCushion(this.cushion - CUSHION_SECONDS.ease);
    const { sum, count } = this.delays;
    this.delays = { sum: 0, count: 0 };
    if (count > 0) this.delayMs = sum / count;
    this.port.postMessage({
      delayMs: this.delayMs,
      underruns: this.underruns,
      bufferedMs: Math.round((this.smoothFill / sampleRate) * 1000),
      driftPpm: Math.round(this.integral * MILLION),
    });
  }

  process(_inputs, [output]) {
    if (output.length < 2) return true;
    if (!this.isPlaying && this.buffered >= this.targetFrames) {
      this.isPlaying = true;
      this.readAt = Math.floor(this.readAt);
      this.skip(this.buffered - this.targetFrames);
    }
    if (this.isPlaying) this.play(output);
    output[0][0] += AWAKE_LEVEL;
    this.report(output[0].length);
    return true;
  }
}

registerProcessor('rotp-stream-player', StreamPlayer);
