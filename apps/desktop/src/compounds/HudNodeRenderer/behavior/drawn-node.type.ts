/* @layer renderer-hud @kind types */
import type {
  HudAnimation, HudBoxStyle, HudContainer, HudEnterExitTransition, HudTransition, PlacedNode, Rect,
} from '@rotp/hud';

type DrawnKind = 'classic' | 'drawn' | 'none';

interface DrawClip { rect: Rect; unit: number; style?: HudBoxStyle }

interface PassedAnimation { rect: Rect; animations: readonly HudAnimation[] }

interface PassedMove {
  owner: string;
  rect: Rect;
  slide?: PlacedNode['slide'];
  enter?: HudEnterExitTransition;
  exit?: HudEnterExitTransition;
}

interface NodeContext {
  clip: DrawClip | null;
  transition?: HudTransition;
  animation?: PassedAnimation;
  move?: PassedMove;
}

interface TrailStep { container: HudContainer; context: NodeContext }

type NodeContexts = ReadonlyMap<string, NodeContext>;

export type { DrawClip, DrawnKind, NodeContext, NodeContexts, PassedMove, TrailStep };
