/* @layer renderer-hud @kind types */
import type { HTMLAttributes, RefObject } from 'react';
import type { HudMenu, HudTouchSpot, HudTouchTarget, PlacedNode } from '@rotp/hud';
import type { MenuEngine } from '../../LayoutMenuView.type';

interface Spot { x: number; y: number }

interface TouchSearch { kinds: readonly HudTouchTarget['kind'][]; reach: number; onButtons: boolean }

interface TouchTargetSet { spots: readonly HudTouchSpot[]; nodes: readonly PlacedNode[] }

interface Finger { id: number; start: Spot; from: string | null; isDragging: boolean }

interface MenuDrag { from: string; by: Spot }

interface MenuTouchInput extends MenuEngine {
  menu: HudMenu;
  open: boolean;
  scale: number;
  spots: readonly HudTouchSpot[];
  containerRef: RefObject<HTMLElement | null>;
}

interface MenuTouchSource { inputNow: () => MenuTouchInput; setDrag: (drag: MenuDrag | null) => void }

type TouchHandlers = Pick<
  HTMLAttributes<HTMLElement>, 'onClickCapture' | 'onPointerCancel' | 'onPointerDown' | 'onPointerMove' | 'onPointerUp'
>;

interface MenuTouch { drag: MenuDrag | null; showsButtons: boolean; handlers: TouchHandlers }

export type {
  Finger, MenuDrag, MenuTouch, MenuTouchInput, MenuTouchSource, Spot, TouchHandlers, TouchSearch, TouchTargetSet,
};
