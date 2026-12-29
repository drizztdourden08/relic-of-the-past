/* @layer shared-types @kind types */
import type { OptionValue, RouteId } from '../route/route.type';
import type { SceneDef } from '../scene/scene.type';

type StreamAccess = 'this-computer' | 'local-network';

type StreamSound = 'computer' | 'stream';

type PictureTiming = 'in-step' | 'fastest';

interface RouteSettings { on: boolean; options: Record<string, OptionValue> }

interface StreamViewsSettings {
  enabled: boolean;
  access: StreamAccess;
  networkKey: string;
  sound: StreamSound;
  keepLocalSound: boolean;
  timing: PictureTiming;
  raisePriority: boolean;
  routes: Record<RouteId, RouteSettings>;
  scenes: readonly SceneDef[];
}

export type { PictureTiming, RouteSettings, StreamAccess, StreamSound, StreamViewsSettings };
