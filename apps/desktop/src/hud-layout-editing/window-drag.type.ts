/* @layer renderer-components @kind types */
interface DragTravel {
  x: number;
  y: number;
}

type DragMove = (travel: DragTravel, event: PointerEvent) => void;

type DragStart = (event: { clientX: number; clientY: number }) => void;

export type { DragMove, DragStart, DragTravel };
