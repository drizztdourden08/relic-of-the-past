/* @layer shared-together @kind types */
import type { IsSharedRoom } from '../place/place.type';
import type { Pose } from '../pose/pose.type';

interface Channel {
  send: (bytes: Uint8Array<ArrayBuffer>, to?: string) => void;
  listen: (events: ChannelEvents) => void;
  close: () => void;
}

interface ChannelEvents {
  opened: () => void;
  message: (from: string, bytes: Uint8Array) => void;
  joined: (player: string) => void;
  left: (player: string) => void;
}

interface SessionSetup {
  channel: Channel;
  name: string;
  sheet: Uint8Array<ArrayBuffer> | null;
  isSharedRoom: IsSharedRoom;
  now: () => number;
}

interface OtherPlayer {
  id: string;
  slot: number;
  name: string;
  pose: Pose;
  isBusy: boolean;
  sheet: Uint8Array<ArrayBuffer> | null;
}

interface Session {
  tick: (own: Pose | null) => readonly OtherPlayer[];
  close: () => void;
}

export type { Channel, ChannelEvents, OtherPlayer, Session, SessionSetup };
