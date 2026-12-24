/* @layer renderer-components @kind types */
import type { GivenInputs, HudContainer, HudLayout, HudPart } from '@rotp/hud';
import type { LayoutDraft } from '../layout-draft.type';
import type { LayoutPlace } from '../layout-refs';
import type { CurrentRoot } from '../layout-roots';
import type { Jump } from '../jump.type';
import type { NodeEdits } from '../node-edits.type';
import type { PartUsePlace } from '../part-edits';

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

interface PartViewInput {
  layout: HudLayout;
  root: CurrentRoot;
  edits: Pick<NodeEdits, 'selectedId'>;
  jump: Jump;
}

interface PartRename { from: string; to: string }

interface PartUndoInput {
  draft: Pick<LayoutDraft, 'draft' | 'redo' | 'redoTo' | 'undo' | 'undoTo'>;
  follow: PartView['follow'];
}

export type {
  OpenPart, PartPath, PartRename, PartScene, PartUndoInput, PartView, PartViewInput, PartVisit, PartWanted,
};
