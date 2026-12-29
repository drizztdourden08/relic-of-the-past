/* @layer renderer-components @kind types */
import type { ObjectLamp, ShadowObject } from '@rotp/game-core';

interface ObjectLampsProps {
  object: ShadowObject;
  onChange: (lamps: ObjectLamp[]) => void;
}

interface LampFieldsProps {
  lamp: ObjectLamp;
  onChange: (patch: Partial<ObjectLamp>) => void;
  isPlaceShown?: boolean;
}

export type { LampFieldsProps, ObjectLampsProps };
