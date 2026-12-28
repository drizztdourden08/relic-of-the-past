/* @layer shared-types @kind types */
import type { DialogFrame } from '@rotp/game-data';
import type { HudInputValue, HudLayout } from '@rotp/hud';
import type { OverlaysSlice } from './overlays-slice.type';
import type { PictureSlice, ViewportSlice } from './picture-slice.type';
import type { StreamNotice } from './stream-notice.type';

interface SplitRow { label: string; elapsedMs: number | null }

type SessionKind = 'none' | 'local' | 'online' | 'archipelia';

interface StreamSlices {
  picture: PictureSlice;
  viewport: ViewportSlice;
  overlays: OverlaysSlice;
  hud: { values: Readonly<Record<string, HudInputValue>>; layout: HudLayout };
  dialog: { frame: DialogFrame | null };
  notices: { shown: readonly StreamNotice[] };
  timer: { elapsedMs: number; running: boolean; readAt: number; splits: readonly SplitRow[] };
  tracker: { items: readonly string[]; completed: readonly string[]; total: number };
  input: { pressed: readonly string[] };
  music: { title: string | null; pack: string | null };
  session: { kind: SessionKind; seedLabel: string | null };
}

export type { SessionKind, SplitRow, StreamSlices };
