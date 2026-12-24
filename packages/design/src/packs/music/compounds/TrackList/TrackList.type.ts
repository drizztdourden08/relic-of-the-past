/* @layer renderer-components @kind types */
import type { MsuPackManifest, MsuSoundDef, SoundChannel } from '@rotp/game-data';
import type { Audition } from '../../behavior/file-audition';
import type { FilePlayerWords } from '../FilePlayer';

type SlotRow = {
  key: string;
  number: string;
  title: string;
  layerCount: number;
  files: string[];
};

type PackSummaryLine = {
  tracks: number;
  sounds: number;
  files: number;
  deluxe: boolean;
};

type ChannelSound = { channel: SoundChannel; sound: MsuSoundDef };

type TrackListWords = {
  trackCount: (count: number) => string;
  soundCount: (count: number) => string;
  fileCount: (count: number) => string;
  layerCount: (count: number) => string;
  deluxe: string;
  empty: string;
  noFile: string;
  music: string;
  sounds: string;
  channels: Record<SoundChannel, string>;
  trackName: (trackNum: number) => string;
  play: (fileName: string) => string;
  stop: (fileName: string) => string;
  player: FilePlayerWords;
};

type TrackListProps = {
  manifest: MsuPackManifest;
  playing: string | null;
  loading: string | null;
  audition: Audition | null;
  notes: ReadonlyMap<string, string>;
  words: TrackListWords;
  onPlay: (fileName: string) => void;
  className?: string;
};

type SlotFileProps = {
  name: string;
  playing: boolean;
  loading: boolean;
  audition: Audition | null;
  note?: string;
  words: TrackListWords;
  onPlay: (fileName: string) => void;
};

type SlotRowViewProps = {
  row: SlotRow;
  playing: string | null;
  loading: string | null;
  audition: Audition | null;
  notes: ReadonlyMap<string, string>;
  words: TrackListWords;
  onPlay: (fileName: string) => void;
};

type SlotSectionProps = {
  title: string;
  rows: SlotRow[];
  playing: string | null;
  loading: string | null;
  audition: Audition | null;
  notes: ReadonlyMap<string, string>;
  words: TrackListWords;
  onPlay: (fileName: string) => void;
};

export type {
  ChannelSound, PackSummaryLine, SlotFileProps, SlotRow, SlotRowViewProps, SlotSectionProps, TrackListProps, TrackListWords,
};
