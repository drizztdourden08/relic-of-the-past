/* @layer bridge-wasm @kind types */
import type { ShadowCastingProject } from '../shadow-casting-types';

interface ProjectOrder {
  project: ShadowCastingProject | null;
}

type WorkerSlip<Order extends ProjectOrder> = Omit<Order, 'project'> & { id: number; project: ShadowCastingProject | null };

interface WorkerAnswer<Made> {
  id: number;
  built: Made | null;
}

interface WorkerMakerParts<Order extends ProjectOrder, Made> {
  open: () => Worker;
  make: (order: Order) => Made | null;
}

export type { ProjectOrder, WorkerAnswer, WorkerMakerParts, WorkerSlip };
