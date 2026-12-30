/* @layer renderer-components @kind types */
import type { EntityLight, LightKind } from '@rotp/game-core';

interface EntityLightFieldsProps {
  light: EntityLight;
  kind: LightKind | null;
  onChange: (patch: Partial<EntityLight>) => void;
}

export type { EntityLightFieldsProps };
