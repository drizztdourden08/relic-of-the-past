/* @layer shared-types @kind types */
interface LightKind {
  id: string;
  name: string;
  color: string;
  strength: number;
  reach: number;
  height: number;
  flicker: { amount: number; speed: number };
  lean: number;
  castsShadows: boolean;
}

export type { LightKind };
