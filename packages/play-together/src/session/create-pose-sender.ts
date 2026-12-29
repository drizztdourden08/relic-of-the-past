/* @layer shared-together @kind logic */
import { packMessage } from '../message/pack-message';
import { SEND_EVERY_MS, STILL_EVERY_MS } from '../motion/motion.constants';
import type { Pose } from '../pose/pose.type';
import { writePose } from '../pose/write-pose';

const same = (a: Uint8Array, b: Uint8Array): boolean => a.length === b.length && a.every((byte, i) => byte === b[i]);

/** Sends a pose at most thirty times a second, and twice a second while nothing about it changes. */
const createPoseSender = (send: (bytes: Uint8Array<ArrayBuffer>) => void): ((pose: Pose, now: number) => void) => {
  let seq = 0;
  let sentAt = -Infinity;
  let sent = new Uint8Array();

  return (pose, now) => {
    if (now - sentAt < SEND_EVERY_MS) return;
    const packed = writePose(pose);
    if (now - sentAt < STILL_EVERY_MS && same(packed, sent)) return;
    send(packMessage({ kind: 'pose', seq, at: Math.round(now), pose }));
    seq += 1;
    sentAt = now;
    sent = packed;
  };
};

export { createPoseSender };
