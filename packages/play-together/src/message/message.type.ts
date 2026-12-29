/* @layer shared-together @kind types */
import type { Pose } from '../pose/pose.type';

interface PoseMessage {
  kind: 'pose';
  seq: number;
  at: number;
  pose: Pose;
}

interface HelloMessage {
  kind: 'hello';
  name: string;
  sheet: string | null;
}

interface WantSheetMessage {
  kind: 'want-sheet';
  sheet: string;
}

interface SheetMessage {
  kind: 'sheet';
  bytes: Uint8Array<ArrayBuffer>;
}

type Message = PoseMessage | HelloMessage | WantSheetMessage | SheetMessage;

export type { HelloMessage, Message, PoseMessage, SheetMessage, WantSheetMessage };
