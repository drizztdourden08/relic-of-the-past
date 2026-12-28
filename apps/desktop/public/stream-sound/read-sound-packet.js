/* @layer renderer-app @kind logic */
import { AUDIO_KIND, BYTES_PER_SAMPLE_FRAME, HEADER_AT, HEADER_BYTES } from './sound-page.constants.js';

const readSoundPacket = (packet) => {
  if (packet.byteLength < HEADER_BYTES) return null;
  const view = new DataView(packet);
  const sampleRate = view.getUint32(HEADER_AT.sampleRate, true);
  const sampleFrames = view.getUint32(HEADER_AT.sampleFrames, true);
  const isAudio = view.getUint8(HEADER_AT.kind) === AUDIO_KIND && view.getUint8(HEADER_AT.format) === 0;
  const fits = packet.byteLength === HEADER_BYTES + sampleFrames * BYTES_PER_SAMPLE_FRAME;
  const time = view.getFloat64(HEADER_AT.time, true);
  return isAudio && fits && sampleRate > 0 ? { sampleRate, sampleFrames, time } : null;
};

export { readSoundPacket };
