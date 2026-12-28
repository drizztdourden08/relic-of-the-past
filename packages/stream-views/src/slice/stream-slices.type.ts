/* @layer shared-types @kind types */
import type { DialogFrame } from '@rotp/game-data';
import type { HudSlice } from './hud-slice.type';
import type { LookSlice } from './look-slice.type';
import type { MenusSlice } from './menus-slice.type';
import type { NavigationSlice } from './navigation-slice.type';
import type { OverlaysSlice } from './overlays-slice.type';
import type { PictureSlice, ViewportSlice } from './picture-slice.type';
import type { StreamNotice } from './stream-notice.type';

interface SplitRow { label: string; elapsedMs: number | null }

interface StreamPrompt {
  glyphs: { src: string; label: string }[];
  label: string;
  hold?: boolean;
}

type SessionKind = 'none' | 'local' | 'online' | 'archipelia';

interface StreamSlices {
  picture: PictureSlice;
  viewport: ViewportSlice;
  overlays: OverlaysSlice;
  hud: HudSlice;
  dialog: { frame: DialogFrame | null; prompts: StreamPrompt[] };
  notices: { shown: readonly StreamNotice[] };
  look: LookSlice;
  menus: MenusSlice;
  navigation: NavigationSlice;
  timer: { elapsedMs: number; running: boolean; readAt: number; splits: readonly SplitRow[] };
  tracker: { items: readonly string[]; completed: readonly string[]; total: number };
  input: { pressed: readonly string[] };
  music: { title: string | null; pack: string | null };
  session: { kind: SessionKind; seedLabel: string | null };
}

export type { SessionKind, SplitRow, StreamPrompt, StreamSlices };
