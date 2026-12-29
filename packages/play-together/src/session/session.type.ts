/* @layer shared-together @kind types */
import type { IsSharedRoom } from '../place/place.type';
import type { Pose } from '../pose/pose.type';

/**
 * The way to the other games. It says itself who a message is from, and may lose, delay or drop messages. A
 * lobby's live channel takes this place later.
 */
interface Channel {
  /** To everybody, or to one player. */
  send: (bytes: Uint8Array<ArrayBuffer>, to?: string) => void;
  listen: (events: ChannelEvents) => void;
  close: () => void;
}

interface ChannelEvents {
  message: (from: string, bytes: Uint8Array) => void;
  joined: (player: string) => void;
  left: (player: string) => void;
}

interface SessionSetup {
  channel: Channel;
  name: string;
  /** The sheet this player wears, null for the game's own. */
  sheet: Uint8Array<ArrayBuffer> | null;
  isSharedRoom: IsSharedRoom;
  /** Milliseconds of a clock that only runs forward. */
  now: () => number;
}

/** Another player as they are to be drawn in this frame. */
interface OtherPlayer {
  id: string;
  /** Their number in the core, 0 to 6. */
  slot: number;
  name: string;
  pose: Pose;
  isBusy: boolean;
  sheet: Uint8Array<ArrayBuffer> | null;
}

interface Session {
  /** Sends this player's pose when it is time, and returns who shares their picture now. */
  tick: (own: Pose | null) => readonly OtherPlayer[];
  close: () => void;
}

export type { Channel, ChannelEvents, OtherPlayer, Session, SessionSetup };
