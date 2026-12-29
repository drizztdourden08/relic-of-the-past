/* @layer renderer-hud @kind types */
interface GesturePoint { id: number; x: number; y: number }

interface WorldControls {
  moveBy: (across: number, down: number) => void;
  zoomBy: (factor: number, across: number, down: number) => void;
  press: (across: number, down: number) => void;
}

interface WorldGestures {
  down: (point: GesturePoint) => void;
  move: (point: GesturePoint) => void;
  up: (id: number) => void;
  wheel: (turn: number, x: number, y: number) => void;
}

export type { GesturePoint, WorldControls, WorldGestures };
