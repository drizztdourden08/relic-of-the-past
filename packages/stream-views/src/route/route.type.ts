/* @layer shared-types @kind types */
type RouteId = 'game' | 'game-no-hud' | 'hud' | 'dialog' | 'notices' | 'timer' | 'run' | 'seed'
  | 'checks' | 'inventory' | 'items' | 'controls' | 'music' | 'sound' | 'minimap' | 'map';

type SliceKind = 'picture' | 'viewport' | 'overlays' | 'hud' | 'dialog' | 'notices' | 'timer' | 'run' | 'seed' | 'tracker'
  | 'input' | 'mapping' | 'music' | 'session' | 'look' | 'menus' | 'navigation';

type OptionValue = string | number | boolean;

type OptionValues = Readonly<Record<string, OptionValue>>;

interface OptionBase { key: string; when?: { key: string; is: readonly string[] } }

type RouteOption = OptionBase & (
  | { kind: 'choice'; values: readonly string[]; initial: string }
  | { kind: 'number'; min: number; max: number; initial: number }
  | { kind: 'switch'; initial: boolean }
  | { kind: 'name'; initial: string }
  | { kind: 'color'; initial: string }
);

type OptionReaders = { [K in RouteOption['kind']]: (option: Extract<RouteOption, { kind: K }>, text: string) => OptionValue | null };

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

export type { OptionReaders, OptionValue, OptionValues, RouteDef, RouteId, RouteOption, RouteSize, SliceKind };
