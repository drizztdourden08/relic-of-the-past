/* @layer renderer-app @kind types */
import type { ComponentType, ReactNode } from 'react';
import type { FeedMessage, FeedSetup, OptionValue, PictureKind, RouteDef, RouteId, StreamNotice, StreamSlices } from '@rotp/stream-views';

type StreamSetup = FeedSetup['setup'];

type RouteOptions = Readonly<Record<string, OptionValue>>;

interface StreamStore {
  setup: StreamSetup | null;
  slices: Partial<StreamSlices>;
  live: boolean;
  away: boolean;
  takeSetup: (setup: StreamSetup) => void;
  takeSlice: (message: FeedMessage) => void;
  setLive: (live: boolean) => void;
  goAway: () => void;
}

interface FrameShot {
  kind: PictureKind;
  width: number;
  height: number;
  sequence: number;
  pixels: Uint8ClampedArray<ArrayBuffer>;
}

interface FeedHandlers {
  url: string;
  onText: (text: string) => void;
  onBinary: (packet: ArrayBuffer) => void;
  onLive: (live: boolean) => void;
}

interface RoutePageProps {
  route: RouteId;
  options: RouteOptions;
}

interface NoticeListProps {
  notices: readonly StreamNotice[];
}

interface NoticeContentProps {
  notice: StreamNotice;
}

interface SizeCanvasProps {
  scale: number;
  anchor?: 'top' | 'bottom';
  fill?: boolean;
  children: ReactNode;
}

interface RouteStageProps {
  route: RouteDef;
}

type RoutePage = ComponentType<RoutePageProps>;

export type { NoticeContentProps, NoticeListProps, SizeCanvasProps, FeedHandlers, FrameShot, RouteOptions, RoutePage, RoutePageProps, RouteStageProps, StreamSetup, StreamStore };
