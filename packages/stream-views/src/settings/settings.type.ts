/* @layer shared-types @kind types */
import type { OptionValue, RouteId } from '../route/route.type';
import type { SceneDef } from '../scene/scene.type';

type StreamAccess = 'this-computer' | 'local-network';

interface RouteSettings { on: boolean; options: Record<string, OptionValue> }

interface StreamViewsSettings {
  enabled: boolean;
  access: StreamAccess;
  networkKey: string;
  routes: Record<RouteId, RouteSettings>;
  scenes: readonly SceneDef[];
}

export type { RouteSettings, StreamAccess, StreamViewsSettings };
