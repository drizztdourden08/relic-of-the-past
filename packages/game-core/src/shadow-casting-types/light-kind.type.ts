/* @layer shared-types @kind types */
interface LightFlicker {
  amount: number;
  speed: number;
}

interface LightKind {
  id: string;
  name: string;
  color: string;
  strength: number;
  reach: number;
  height: number;
  flicker: LightFlicker;
  lean: number;
  castsShadows: boolean;
  isFire?: boolean;
}

export type { LightFlicker, LightKind };
