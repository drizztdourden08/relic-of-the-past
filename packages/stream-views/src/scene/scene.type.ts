/* @layer shared-types @kind types */
import type { OptionValue, RouteId } from '../route/route.type';

interface SceneBox {
  route: RouteId;
  x: number;
  y: number;
  width: number;
  height: number;
  options: Record<string, OptionValue>;
}

interface SceneDef {
  id: string;
  label: string;
  width: number;
  height: number;
  boxes: readonly SceneBox[];
}

type PublicScene = Omit<SceneDef, 'label'>;

export type { PublicScene, SceneBox, SceneDef };
