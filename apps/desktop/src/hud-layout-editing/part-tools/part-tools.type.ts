/* @layer renderer-components @kind types */
import type { HudLayout } from '@rotp/hud';
import type { LayoutDraft } from '../layout-draft.type';
import type { CurrentRoot } from '../layout-roots';
import type { NodeEdits } from '../node-edits.type';
import type { PartView } from '../part-view';

type PartNamingRequest = { mode: 'make'; id: string } | { mode: 'rename'; name: string };

interface PartToolsInput {
  layout: HudLayout;
  root: CurrentRoot;
  step: LayoutDraft['step'];
  edits: Pick<NodeEdits, 'insert' | 'select'>;
  view: PartView;
}

interface PartNaming {
  request: PartNamingRequest | null;
  initialName: string;
  problemOf: (name: string) => string | null;
  confirm: (name: string) => void;
  cancel: () => void;
}

interface PartTools {
  naming: PartNaming;
  askMake: (id: string) => void;
  askRename: (name: string) => void;
  unpack: (id: string) => void;
  edit: (id: string) => void;
  place: (name: string) => void;
  duplicate: (name: string) => void;
  remove: (name: string) => void;
}

type PartNodeActions = Pick<PartTools, 'askMake' | 'edit' | 'unpack'>;

type PartRowActions = Pick<PartTools, 'askRename' | 'duplicate' | 'place' | 'remove'> & Pick<PartView, 'open'>;

interface PartRow { name: string; uses: number; loops: boolean }

export type { PartNaming, PartNamingRequest, PartNodeActions, PartRow, PartRowActions, PartTools, PartToolsInput };
