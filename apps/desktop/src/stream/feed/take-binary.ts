/* @layer renderer-app @kind logic */
import { frameHub } from './frame-hub';
import { readFrame } from './read-frame';

const takeBinary = (packet: ArrayBuffer): void => {
  void readFrame(packet).then((shot) => {
    if (shot) frameHub.take(shot);
  });
};

export { takeBinary };
