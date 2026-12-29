/* @layer packages @kind logic */
import { decodeMessage, PLAY_PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { MESSAGE_MAX_BYTES } from './stand-in.constants';

const readMessage = (text: string): PlayServerMessage | null => {
  const decoded = decodeMessage(text, { direction: 's2c', maxBytes: MESSAGE_MAX_BYTES, version: PLAY_PROTOCOL_VERSION });
  return decoded.ok ? decoded.message as PlayServerMessage : null;
};

export { readMessage };
