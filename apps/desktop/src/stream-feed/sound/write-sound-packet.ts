/* @layer renderer-lib @kind logic */
import { AUDIO_FORMAT, BINARY_HEADER_BYTES, writeAudioHeader } from '@rotp/stream-views';

interface PacketFacts {
  sequence: number;
  sampleRate: number;
  sampleFrames: number;
  position: number;
}

const writeSoundPacket = (packet: ArrayBuffer, facts: PacketFacts): ArrayBuffer => {
  writeAudioHeader(new DataView(packet, 0, BINARY_HEADER_BYTES), { format: AUDIO_FORMAT.pcm16, ...facts });
  return packet;
};

export { writeSoundPacket };
