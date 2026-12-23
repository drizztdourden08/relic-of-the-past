/* @layer renderer-hud @kind types */
import type { HudAnimation, HudBoxStyle, HudContainer, HudTransition, Rect } from '@rotp/hud';

type DrawnKind = 'classic' | 'drawn' | 'none';

interface DrawClip { rect: Rect; unit: number; style?: HudBoxStyle }

interface PassedAnimation { rect: Rect; animations: readonly HudAnimation[] }

interface NodeContext {
  clip: DrawClip | null;
  transition?: HudTransition;
  animation?: PassedAnimation;
}

interface TrailStep { container: HudContainer; context: NodeContext }

type NodeContexts = ReadonlyMap<string, NodeContext>;

export type { DrawClip, DrawnKind, NodeContext, NodeContexts, PassedAnimation, TrailStep };
