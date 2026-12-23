/* @layer shared-types @kind types */
import type { HudContainer } from '../hud-node';

type HudNoticeAnchor = 'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right';

type HudNoticeStack = 'down' | 'up';

interface HudNoticePlace {
  anchor: HudNoticeAnchor;
  stack: HudNoticeStack;
  gap?: number;
  insetX?: number;
  insetY?: number;
  max?: number;
}

interface HudNoticeTiming {
  stay: number;
  enter?: number;
  exit?: number;
  slide?: number;
}

interface HudNoticeShow {
  place: HudNoticePlace;
  timing: HudNoticeTiming;
}

interface HudNotices extends HudNoticeShow {
  banner: HudNoticeShow;
  splitAt?: number;
  trimAt?: number;
  node: HudContainer;
}

type HudNoticeKind = 'item' | 'check' | 'connection' | 'place';

type HudNoticeTone = 'plain' | 'good' | 'warning' | 'bad';

interface HudNoticeValues {
  kind: HudNoticeKind;
  tone: HudNoticeTone;
  title: string;
  detail?: string;
  picture?: string;
}

interface HudShipProblem {
  path: string;
  reason: string;
}

export type {
  HudNoticeAnchor, HudNoticeKind, HudNoticePlace, HudNoticeShow, HudNoticeStack, HudNoticeTiming, HudNoticeTone,
  HudNoticeValues, HudNotices, HudShipProblem,
};
