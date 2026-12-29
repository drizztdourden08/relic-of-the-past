/* @layer shared-together @kind logic */
import type { Pose } from '../pose/pose.type';
import { MESSAGE_CODE, MESSAGE_VERSION } from './message.constants';
import { unpackMessage } from './unpack-message';

const poseOfMessage = (bytes: Uint8Array): Pose | null => {
  if (bytes[0] !== MESSAGE_VERSION || bytes[1] !== MESSAGE_CODE.pose) return null;
  const message = unpackMessage(bytes);
  return message?.kind === 'pose' ? message.pose : null;
};

export { poseOfMessage };
