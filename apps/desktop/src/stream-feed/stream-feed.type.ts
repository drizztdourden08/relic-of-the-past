/* @layer renderer-lib @kind types */
import type { SharedStore } from '@drizztdourden08/brock-react';
import type { RunContext } from '@rotp/game-data';
import type { RunRecord, SeedCardFacts } from '@rotp/run-record';
import type { TrackerTells } from '@rotp/randomizer';
import type { Demand, SliceKind, StreamSlices, StreamViewsSettings, TrackerArea } from '@rotp/stream-views';
import type { getSessionState } from '@app/game/randomizer-client';
import type { CardFace } from '@app/views/RunCardDialog/RunCardDialog.type';

type Stop = () => void;

type Watch = (listener: () => void) => Stop;

type SliceSources = { [K in SliceKind]: SharedStore<StreamSlices[K]> };

interface Pulse {
  beat: Watch;
  slow: Watch;
}

type FeedPort = Pick<MessagePort, 'postMessage'>;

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

interface OccasionBook<T> {
  current: () => T;
  watch: Watch;
}

interface OccasionBookDeps<T> {
  atRest: T;
  occasionNow: () => string;
  load: () => Promise<T>;
  sources: readonly Watch[];
}

interface CardParts {
  run: RunRecord | null;
  seed: SeedCardFacts | null;
  face: CardFace;
}

interface HeldRun {
  state: ReturnType<typeof getSessionState> | null;
  streaming: boolean;
  tells: TrackerTells;
  run: RunContext;
}

interface CountedArea extends TrackerArea { latest: number }

export type {
  Book, BookAttach, BookEdit, CardParts, CountedArea, FeedLink, FeedPort, FrameTap, FrameWish, HeldRun, OccasionBook, OccasionBookDeps, Pulse,
  SliceSender, SliceSources, SoundSettings, Stop,
  StreamFeedDeps, StreamFeedRun, Watch,
};
