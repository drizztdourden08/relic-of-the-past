/* @layer shared-types @kind types */
import type { HudContainer } from '../hud-node';
import type { HudNotices } from '../hud-notices';

type HudClusterReveal = 'always' | 'on-change' | 'never';

interface HudLayout {
  id: string;
  name: string;
  builtIn: boolean;
  basedOn?: string;
  glyphPack?: string;
  inGameplay?: HudClusterReveal;
  screen: HudContainer;
  notices?: HudNotices;
  streamer?: HudContainer;
}

export type { HudClusterReveal, HudLayout };
