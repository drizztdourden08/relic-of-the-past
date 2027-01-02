/* @layer renderer-hud @kind types */
import type { CSSProperties } from 'react';
import type {
  HudElementSpec, HudEnterExitTransition, HudMenu, HudMenuData, HudMenuEvent, HudMenuPress, HudMenuState, HudMenuView, PlacedNode, Size,
} from '@rotp/hud';
import type { MapPage } from '@app/game/map-view';
import type { MenuHeldListener, MenuTap, MenuTapListener, StickTilt } from '@app/input/menu-presses';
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
  onShort: MenuTapListener;
  assignmentOf: (tap: MenuTap) => string | null;
  onAssigning: (slot: number) => void;
  setAssignment: (read: ((tap: MenuTap) => string | null) | null, show?: (slot: number) => void) => void;
  onTap: MenuTapListener;
  onHeld: MenuHeldListener;
  onTilt: (tilt: StickTilt) => void;
  heldNow: () => readonly HudMenuPress[];
  tiltNow: () => StickTilt;
  listen: (listener: ((tap: MenuTap) => void) | null) => void;
}

interface MenuSessionProps {
  menu: HudMenu;
  open: boolean;
  fade: CSSProperties;
  relay: TapRelay;
  hero: HudMenuHero | null;
  snapshot: string | null;
}

type WayPresses = Readonly<Record<'up' | 'down' | 'left' | 'right', HudMenuPress>>;

interface MapGrip {
  tall: number;
  steerBy?: (x: number, y: number) => void;
  moveBy: (x: number, y: number) => void;
  zoomBy: (factor: number) => void;
}

interface MapPanInput extends Pick<MenuEngine, 'placed' | 'zoomWay'> {
  open: boolean;
  relay: TapRelay;
  page: MapPage | null;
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
  zoomWay: (held: readonly HudMenuPress[]) => number;
  assignment: (eventOf: MenuEventOf) => string | null;
  send: (eventOf: MenuEventOf, approval?: string | number) => void;
}

export type {
  ElementTest, GameSnapshot, GameSnapshotInput, LayoutMenuViewProps, MapGrip, MapPanInput, MenuEngine, MenuEngineInput, MenuEventOf, MenuFade,
  MenuFadeInput, MenuFeed, MenuSessionProps, TapRelay, WayPresses,
};
