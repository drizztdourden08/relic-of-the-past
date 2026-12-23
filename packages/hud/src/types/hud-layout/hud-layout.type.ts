/* @layer shared-types @kind types */
import type { BasedOn } from '@rotp/game-data';
import type { HudMenu, HudQuickMenu } from '../hud-menu';
import type { HudContainer } from '../hud-node';
import type { HudNotices } from '../hud-notices';
import type { HudPart } from '../hud-part';

type HudScreenRoot = HudContainer;

type HudClusterReveal = 'always' | 'on-change' | 'never';

interface HudLayout {
  id: string;
  name: string;
  builtIn: boolean;
  basedOn?: string;
  credit?: BasedOn;
  glyphPack?: string;
  inGameplay?: HudClusterReveal;
  screen: HudScreenRoot;
  notices?: HudNotices;
  streamer?: HudContainer;
  menu?: HudMenu;
  quick?: HudQuickMenu;
  palette?: Record<string, string>;
  parts?: Record<string, HudPart>;
}

export type { HudClusterReveal, HudLayout, HudScreenRoot };
