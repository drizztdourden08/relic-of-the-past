/* @layer renderer-hud @kind types */
import type { CSSProperties, HTMLAttributes } from 'react';
import type {
  HudElementSpec, HudEnterExitTransition, HudMenu, HudMenuData, HudMenuEvent, HudMenuPress, HudMenuState, HudMenuView, PlacedNode, Size,
} from '@rotp/hud';
import type { MenuHeldListener, MenuTap, MenuTapListener } from '@app/input/menu-presses';
import type { MenuGame } from '@app/hud/menu-data';
import type { HudWorldView } from '../../compounds/HudWorldMap';
import type { HudMenuHero } from '../../compounds/HudNodeRenderer';
import type { HudDrawing } from '../HudLayoutView/HudLayoutView.type';

interface LayoutMenuViewProps {
  menu: HudMenu;
}

interface MenuFadeInput {
  open: boolean;
  enter?: HudEnterExitTransition;
  exit?: HudEnterExitTransition;
}

interface MenuFade {
  drawn: boolean;
  session: number;
  style: CSSProperties;
}

interface GameSnapshotInput {
  wanted: boolean;
  drawn: boolean;
  session: number;
}

interface GameSnapshot {
  url: string | null;
  taken: boolean;
}

interface TapRelay {
  onTap: MenuTapListener;
  onHeld: MenuHeldListener;
  onTilt: (tilt: number) => void;
  heldNow: () => readonly HudMenuPress[];
  listen: (listener: ((tap: MenuTap) => void) | null) => void;
  zoomWith: (zoomer: ((factor: number) => void) | null) => void;
}

interface MenuSessionProps {
  menu: HudMenu;
  open: boolean;
  fade: CSSProperties;
  relay: TapRelay;
  hero: HudMenuHero | null;
  snapshot: string | null;
}

interface WorldPanInput {
  open: boolean;
  relay: TapRelay;
  placed: readonly PlacedNode[];
  world: HudWorldView | null;
}

type ElementTest = (element: HudElementSpec) => boolean;

interface MenuFeed {
  game: MenuGame;
  data: HudMenuData;
}

interface MenuEngineInput {
  menu: HudMenu;
  feed: MenuFeed;
  size: Size;
  ctx: HudDrawing['ctx'];
}

type MenuEventOf = (state: HudMenuState, view: HudMenuView) => HudMenuEvent | null;

interface MenuEngine {
  placed: readonly PlacedNode[];
  focus: string | null;
  numbers: Record<string, number>;
  canPress: (on: HudMenuPress) => boolean;
  send: (eventOf: MenuEventOf) => void;
}

type ZoomHandlers = Pick<HTMLAttributes<HTMLElement>, 'onWheel' | 'onTouchMove' | 'onTouchEnd'>;

export type {
  ElementTest, GameSnapshot, GameSnapshotInput, LayoutMenuViewProps, MenuEngine, MenuEngineInput, MenuEventOf, MenuFade,
  MenuFadeInput, MenuFeed, MenuSessionProps, TapRelay, WorldPanInput, ZoomHandlers,
};
