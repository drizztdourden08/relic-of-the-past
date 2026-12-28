/* @layer shared-config @kind logic */
import { AUDIO_FORMAT, AUDIO_HEADER_AT, AUDIO_SHAPE, BINARY_HEADER_BYTES, BINARY_KIND } from './binary-header.constants';
import type { AudioHeader } from './binary-header.type';

const readAudioHeader = (source: DataView): AudioHeader | null => {
  if (source.byteLength < BINARY_HEADER_BYTES || source.getUint8(AUDIO_HEADER_AT.kind) !== BINARY_KIND.audio) return null;
  const sampleFrames = source.getUint32(AUDIO_HEADER_AT.sampleFrames, true);
  const sampleRate = source.getUint32(AUDIO_HEADER_AT.sampleRate, true);
  const fits = source.byteLength === BINARY_HEADER_BYTES + sampleFrames * AUDIO_SHAPE.bytesPerSampleFrame;
  if (source.getUint8(AUDIO_HEADER_AT.format) !== AUDIO_FORMAT.pcm16 || !fits || sampleRate === 0) return null;
  return {
    format: AUDIO_FORMAT.pcm16,
    sequence: source.getUint32(AUDIO_HEADER_AT.sequence, true),
    sampleRate,
    sampleFrames,
    position: source.getFloat64(AUDIO_HEADER_AT.position, true),
  };
};

export { readAudioHeader };
