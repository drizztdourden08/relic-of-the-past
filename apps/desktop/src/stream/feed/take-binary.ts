/* @layer renderer-app @kind logic */
import { readFrameHeader } from '@rotp/stream-views';
import { frameHub } from './frame-hub';
import { holdLine } from './hold-line';
import { readFrame } from './read-frame';

const showFrame = (packet: ArrayBuffer): void => {
  void readFrame(packet).then((shot) => {
    if (shot) frameHub.take(shot);
  });
};

const takeBinary = (packet: ArrayBuffer): void => {
  const header = readFrameHeader(new DataView(packet));
  if (header) holdLine.take(header.time, () => showFrame(packet));
};

export { takeBinary };
