/* @layer renderer-hud @kind types */
import type { HTMLAttributes, RefObject } from 'react';
import type { HudMenu, HudTouchSpot, HudTouchTarget, PlacedNode } from '@rotp/hud';
import type { MenuEngine } from '../LayoutMenuView.type';

interface Spot { x: number; y: number }

interface PointerSearch { kinds: readonly HudTouchTarget['kind'][]; reach: number; onButtons: boolean }

interface TouchTargetSet { spots: readonly HudTouchSpot[]; nodes: readonly PlacedNode[] }

interface HeldPointer { id: number; start: Spot; since: number; over: string; completed: boolean; from: string | null; isMouse: boolean; isDragging: boolean }

interface MenuDrag { from: string; by: Spot }

interface MenuPointerInput extends MenuEngine {
  menu: HudMenu;
  open: boolean;
  scale: number;
  setAssigningSlot: (slot: number) => void;
  spots: readonly HudTouchSpot[];
  containerRef: RefObject<HTMLElement | null>;
}

interface MenuPointerSource {
  inputNow: () => MenuPointerInput;
  setDrag: (drag: MenuDrag | null) => void;
  setReacts: (reacts: boolean) => void;
}

interface MouseLead {
  moveTo: (spot: Spot) => void;
  choose: (at: string) => void;
  ownFocus: () => string | null;
}

type PointerHandlers = Pick<
  HTMLAttributes<HTMLElement>,
  'onLostPointerCapture' | 'onClickCapture' | 'onContextMenu' | 'onPointerCancel' | 'onPointerDown' | 'onPointerLeave' | 'onPointerMove' | 'onPointerUp'
>;

interface MenuPointer { drag: MenuDrag | null; reacts: boolean; showsButtons: boolean; handlers: PointerHandlers }

export type {
  HeldPointer, MenuDrag, MenuPointer, MenuPointerInput, MenuPointerSource, MouseLead, PointerHandlers, PointerSearch, Spot,
  TouchTargetSet,
};
