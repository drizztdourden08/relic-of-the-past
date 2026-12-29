/* @layer renderer-lib @kind logic */
import { AUDIO_FORMAT, BINARY_HEADER_BYTES, writeAudioHeader } from '@rotp/stream-views';

const soundHeader = (sampleRate: number, sampleFrames: number): ArrayBuffer => {
  const header = new ArrayBuffer(BINARY_HEADER_BYTES);
  writeAudioHeader(new DataView(header), { format: AUDIO_FORMAT.pcm16, sequence: 0, sampleRate, sampleFrames, time: Date.now() });
  return header;
};

export { soundHeader };
