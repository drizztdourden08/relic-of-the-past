/* @layer renderer-lib @kind types */
import type { SharedStore } from '@drizztdourden08/brock-react';
import type { Demand, SliceKind, StreamSlices, StreamViewsSettings } from '@rotp/stream-views';

type Stop = () => void;

type Watch = (listener: () => void) => Stop;

type SliceSources = { [K in SliceKind]: SharedStore<StreamSlices[K]> };

interface Pulse {
  beat: Watch;
  slow: Watch;
}

interface FeedPort {
  postMessage: (message: unknown, transfer?: Transferable[]) => void;
}

interface SliceSender {
  send: <K extends SliceKind>(kind: K, slice: StreamSlices[K]) => void;
  forget: (kind: SliceKind) => void;
}

type FrameWish = Pick<Demand, 'frames' | 'bare'>;

interface FrameTap {
  watch: (wish: FrameWish) => void;
}

interface Book<T> {
  current: () => readonly T[];
  watch: Watch;
}

type BookEdit<T> = (change: (entries: readonly T[]) => readonly T[]) => void;

type BookAttach<T> = (edit: BookEdit<T>) => Stop;

type SoundSettings = Pick<StreamViewsSettings, 'sound' | 'keepLocalSound'>;

interface StreamFeedRun {
  follow: (demand: Demand) => void;
  setSound: (settings: SoundSettings) => void;
  stop: Stop;
}

interface StreamFeedDeps {
  port: FeedPort;
  sound: SoundSettings;
}

interface FeedLink {
  wanted: boolean;
  asking: boolean;
  port: MessagePort | null;
  run: StreamFeedRun | null;
  sound: SoundSettings;
}

export type {
  Book, BookAttach, BookEdit, FeedLink, FeedPort, FrameTap, FrameWish, Pulse, SliceSender, SliceSources, SoundSettings, Stop,
  StreamFeedDeps, StreamFeedRun, Watch,
};
