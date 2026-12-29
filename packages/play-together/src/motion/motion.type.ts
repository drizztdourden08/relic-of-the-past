/* @layer shared-together @kind types */
import type { PoseMessage } from '../message/message.type';
import type { Place } from '../place/place.type';
import type { Pose } from '../pose/pose.type';

interface Snapshot {
  at: number;
  pose: Pose;
}

/** How far a guess was off, and since when that is known. */
interface Miss {
  x: number;
  y: number;
  since: number;
}

/** The snapshot shown now, and where its player is by then. */
interface Spot {
  shown: Snapshot;
  x: number;
  y: number;
}

/** What is shown of a player now: the pose moved to where they are, and the places they are on screen in. */
interface TrackView {
  pose: Pose;
  places: readonly Place[];
  isLoading: boolean;
}

/** One other player's movement, out of messages that come late, unevenly or not at all. */
interface Track {
  hear: (message: PoseMessage, now: number) => void;
  view: (now: number) => TrackView | null;
}

export type { Miss, Snapshot, Spot, Track, TrackView };
