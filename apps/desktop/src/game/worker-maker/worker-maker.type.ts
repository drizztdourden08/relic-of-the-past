/* @layer renderer-lib @kind types */
import type { ShadowCastingProject } from '@rotp/game-core/shadow-casting-types';

interface ProjectOrder {
  project: ShadowCastingProject;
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
