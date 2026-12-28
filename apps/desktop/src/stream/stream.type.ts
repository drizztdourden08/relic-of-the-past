/* @layer renderer-app @kind types */
import type { ComponentType, ReactNode, RefObject } from 'react';
import type { FeedMessage, FeedSetup, OptionValue, PictureKind, RouteDef, RouteId, StreamCardContent, StreamNotice, StreamSlices } from '@rotp/stream-views';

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

interface RunTimes {
  real: string;
  game: string;
}

interface HeldItem {
  at: number;
  run: () => void;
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

interface NoticePageProps extends NoticeListProps {
  rows: number;
}

interface NoticeContentProps {
  notice: StreamNotice;
}

interface SizeCanvasProps {
  scale: number;
  shift?: number;
  children: ReactNode;
}

interface LeastRoom {
  width: number;
  height: number;
}

type LeastRoomOf = (room: LeastRoom) => LeastRoom;

type LeastRoomWish = LeastRoom | LeastRoomOf;

interface WholeFit {
  roomRef: RefObject<HTMLElement | null>;
  drawnRef: RefObject<HTMLElement | null>;
}

interface WholePageProps {
  least: LeastRoomWish;
  children: ReactNode;
}

interface StreamCardProps {
  card: StreamCardContent;
}

interface RouteStageProps {
  route: RouteDef;
}

type RoutePage = ComponentType<RoutePageProps>;

export type { NoticeContentProps, NoticeListProps, NoticePageProps, SizeCanvasProps, FeedHandlers, FrameShot, HeldItem, LeastRoom, LeastRoomOf, LeastRoomWish, RouteOptions, RoutePage, RoutePageProps, RouteStageProps, RunTimes, StreamCardProps, StreamSetup, StreamStore, WholeFit, WholePageProps };
