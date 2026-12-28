/* @layer shared-types @kind types */
type RouteId = 'game' | 'game-no-hud' | 'hud' | 'dialog' | 'notices' | 'timer' | 'run' | 'seed'
  | 'checks' | 'inventory' | 'items' | 'controls' | 'music' | 'sound';

type SliceKind = 'picture' | 'viewport' | 'overlays' | 'hud' | 'dialog' | 'notices' | 'timer' | 'tracker' | 'input' | 'music' | 'session'
  | 'look' | 'menus' | 'navigation';

type OptionValue = string | number | boolean;

type OptionValues = Readonly<Record<string, OptionValue>>;

type RouteOption =
  | { key: string; kind: 'choice'; values: readonly string[]; initial: string }
  | { key: string; kind: 'number'; min: number; max: number; initial: number }
  | { key: string; kind: 'switch'; initial: boolean }
  | { key: string; kind: 'name'; initial: string }
  | { key: string; kind: 'color'; initial: string };

interface RouteSize { width: number; height: number }

interface RouteDef {
  id: RouteId;
  path: string;
  frames: boolean;
  bare?: boolean;
  sound: boolean;
  needs: readonly SliceKind[];
  size: RouteSize | 'picture';
  options: readonly RouteOption[];
}

export type { OptionValue, OptionValues, RouteDef, RouteId, RouteOption, RouteSize, SliceKind };
