/* @layer shared-together @kind types */
import type { Pose } from '../pose/pose.type';

/** How a player looks and stands. |at| is the sender's own clock, |seq| counts its poses. */
interface PoseMessage {
  kind: 'pose';
  seq: number;
  at: number;
  pose: Pose;
}

/** Who a player is; |sheet| names the sheet they wear, null for the game's own. */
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
