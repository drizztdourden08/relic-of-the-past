/* @layer shared-types @kind types */
import type { DialogFrame } from '@rotp/game-data';
import type { HudSlice } from './hud-slice.type';
import type { LookSlice } from './look-slice.type';
import type { MenusSlice } from './menus-slice.type';
import type { NavigationSlice } from './navigation-slice.type';
import type { OverlaysSlice } from './overlays-slice.type';
import type { PictureSlice, ViewportSlice } from './picture-slice.type';
import type { StreamCardContent, TimerSlice } from './run-slice.type';
import type { StreamNotice } from './stream-notice.type';
import type { TrackerSlice } from './tracker-slice.type';

type SessionKind = 'none' | 'local' | 'online' | 'archipelia';

interface StreamSlices {
  picture: PictureSlice;
  viewport: ViewportSlice;
  overlays: OverlaysSlice;
  hud: HudSlice;
  dialog: { frame: DialogFrame | null };
  notices: { shown: readonly StreamNotice[]; items: readonly StreamNotice[] };
  look: LookSlice;
  menus: MenusSlice;
  navigation: NavigationSlice;
  timer: TimerSlice;
  run: { card: StreamCardContent | null };
  seed: { card: StreamCardContent | null };
  tracker: TrackerSlice;
  input: { live: object };
  mapping: { setup: object };
  music: { title: string | null; pack: string | null };
  session: { kind: SessionKind; seedLabel: string | null };
}

export type { SessionKind, StreamSlices };
