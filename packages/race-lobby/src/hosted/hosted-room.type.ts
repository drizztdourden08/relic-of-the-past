/* @layer packages @kind types */
import type { RoomTls } from '@drizztdourden08/archipelia-lobby-protocol';

interface HostedStart {
  room: { address: string; host: string; port: number; tls: RoomTls; password?: string; localAddress?: string };
  slots: { name: string }[];
}

interface HostedRoomInput {
  server: string;
  started: HostedStart;
  movedTo: string | null;
}

interface HostedRoom {
  serverUrl: string;
  slotName: string;
  password?: string;
}

export type { HostedRoom, HostedRoomInput, HostedStart };
