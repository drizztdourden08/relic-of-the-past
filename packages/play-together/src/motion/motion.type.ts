/* @layer shared-together @kind types */
import type { PoseMessage } from '../message/message.type';
import type { Place } from '../place/place.type';
import type { Pose } from '../pose/pose.type';

interface Snapshot {
  at: number;
  pose: Pose;
}

interface Miss {
  x: number;
  y: number;
  since: number;
}

interface Spot {
  shown: Snapshot;
  x: number;
  y: number;
}

interface TrackView {
  pose: Pose;
  places: readonly Place[];
  isLoading: boolean;
}

interface Track {
  hear: (message: PoseMessage, now: number) => void;
  view: (now: number) => TrackView | null;
}

export type { Miss, Snapshot, Spot, Track, TrackView };
