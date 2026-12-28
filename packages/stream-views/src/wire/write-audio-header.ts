/* @layer shared-config @kind logic */
import { AUDIO_HEADER_AT, BINARY_KIND } from './binary-header.constants';
import type { AudioHeader } from './binary-header.type';

const writeAudioHeader = (target: DataView, { format, sequence, sampleRate, sampleFrames, position }: AudioHeader): void => {
  target.setUint8(AUDIO_HEADER_AT.kind, BINARY_KIND.audio);
  target.setUint8(AUDIO_HEADER_AT.format, format);
  target.setUint32(AUDIO_HEADER_AT.sequence, sequence >>> 0, true);
  target.setUint32(AUDIO_HEADER_AT.sampleRate, sampleRate, true);
  target.setUint32(AUDIO_HEADER_AT.sampleFrames, sampleFrames, true);
  target.setFloat64(AUDIO_HEADER_AT.position, position, true);
};

export { writeAudioHeader };
