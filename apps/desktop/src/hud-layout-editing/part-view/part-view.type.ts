/* @layer renderer-components @kind types */
import type { GivenInputs, HudContainer, HudLayout, HudPart } from '@rotp/hud';
import type { LayoutPlace } from '../layout-refs';
import type { CurrentRoot } from '../layout-roots';
import type { PartUsePlace } from '../part-edits';
import type { Jump } from '../useJump';

type PartPath = readonly PartUsePlace[];

interface PartVisit {
  key: string;
  path: PartPath;
  back: { rootKey: string; selectedId: string | null };
}

interface PartWanted { layout: HudLayout; name: string; path: PartPath }

interface PartScene {
  layout: HudLayout;
  key: string;
  frame: HudContainer;
  place: LayoutPlace;
  given: GivenInputs;
  insideList: boolean;
}

interface OpenPart extends Pick<PartScene, 'given' | 'insideList' | 'place'> { name: string; part: HudPart }

interface PartView {
  opened: OpenPart | null;
  stage: { layout: HudLayout; root: CurrentRoot };
  backTo: string | null;
  open: (name: string, use?: PartUsePlace) => void;
  back: () => void;
  jumpFromStage: Jump;
  follow: (from: string, to: string) => void;
}

export type { OpenPart, PartPath, PartScene, PartView, PartVisit, PartWanted };
