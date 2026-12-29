/* @layer packages @kind types */
import type { PlayClientMessage, PlayServerMessage, RaceReport } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceJoinConfig, RaceJoinDeps, RaceLobbyState } from '../port/race-session.type';

interface WireEvents {
  onOpen: () => void;
  onText: (text: string) => void;
  onClose: () => void;
}

interface Wire {
  send: (text: string) => void;
  close: () => void;
}

type OpenWire = (server: string, events: WireEvents) => Wire;

type StateListener = (event: unknown, state: RaceLobbyState) => void;

type SignedMessage = Extract<PlayClientMessage, { counter?: number }>;

type ServerMessage<T extends PlayServerMessage['type']> = Extract<PlayServerMessage, { type: T }>;

type ReportFields = RaceReport extends infer R ? R extends RaceReport ? Omit<R, 'type' | 'at' | 'counter' | 'sig' | 'seq'> : never : never;

interface Download {
  parts: Uint8Array[];
  done: (bytes: Uint8Array) => void;
}

interface StandInCtx {
  config: RaceJoinConfig;
  deps: RaceJoinDeps;
  wire: Wire | null;
  state: RaceLobbyState;
  listeners: Set<StateListener>;
  seq: number;
  counter: number;
  nonce: string | null;
  tail: Promise<void>;
  chunkBytes: number;
  bestTrip: number;
  downloads: Map<string, Download>;
}

type Handlers = { [K in PlayServerMessage['type']]?: (ctx: StandInCtx, message: Extract<PlayServerMessage, { type: K }>) => void };

export type { Download, Handlers, OpenWire, ReportFields, ServerMessage, SignedMessage, StandInCtx, StateListener, Wire, WireEvents };
