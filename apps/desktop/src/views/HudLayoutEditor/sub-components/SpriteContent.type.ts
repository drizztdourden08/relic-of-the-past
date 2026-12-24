/* @layer renderer-components @kind types */
import type { HudElementSpec } from '@rotp/hud';

type SpriteSpec = Extract<HudElementSpec, { type: 'sprite' }>;

interface SpriteContentProps {
  spec: SpriteSpec;
  onChange: (patch: Partial<SpriteSpec>) => void;
  insideRepeat?: boolean;
}

export type { SpriteContentProps };
