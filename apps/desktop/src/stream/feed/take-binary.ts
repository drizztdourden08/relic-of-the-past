/* @layer renderer-app @kind logic */
import { BINARY_KIND, readBinaryKind } from '@rotp/stream-views';
import { frameHub } from './frame-hub';
import { readFrame } from './read-frame';

const takeBinary = (packet: ArrayBuffer): void => {
  if (readBinaryKind(new DataView(packet)) !== BINARY_KIND.frame) return;
  void readFrame(packet).then((shot) => {
    if (shot) frameHub.take(shot);
  });
};

export { takeBinary };
