/* @layer renderer-components @kind types */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { Facing, Point } from '@rotp/game-core';
import type { ManualSavePlace, ManualSaveRefusal, ManualSaveResult } from '@app/game/save-studio-build';

/** Where Link stands: the spot the screen's own entrance gives, or a position in tiles or pixels. */
type PositionMode = 'arrival' | 'tile' | 'px';

type FacingChoice = Facing | 'keep';

interface ManualForm {
  screenId: string | null;
  mode: PositionMode;
  x: number;
  y: number;
  facing: FacingChoice;
  name: string;
}

type BuildState =
  | { phase: 'idle' }
  | { phase: 'building' }
  | { phase: 'done'; result: ManualSaveResult };

type BuildManualSave = (block: Uint8Array, place: ManualSavePlace, name: string) => Promise<ManualSaveResult>;

interface ManualSaveDialogProps {
  open: boolean;
  block: Uint8Array;
  presetName: string | null;
  fileName: string | null;
  onBuild: BuildManualSave;
  onClose: () => void;
}

type ManualSaveParams = Pick<ManualSaveDialogProps, 'block' | 'presetName' | 'fileName' | 'onBuild'>;

type SetManualField = <K extends keyof ManualForm>(key: K, value: ManualForm[K]) => void;

interface ManualSaveState {
  form: ManualForm;
  state: BuildState;
  canBuild: boolean;
  set: SetManualField;
  moveTo: (at: Point) => void;
  build: () => Promise<void>;
}

interface ScreenRow {
  id: string;
  label: string;
  group: string;
}

interface PlaceFieldsProps {
  form: ManualForm;
  disabled: boolean;
  onSet: SetManualField;
}

interface BuildOutcomeProps {
  state: BuildState;
  onMoveTo: (at: Point) => void;
}

interface RefusalCalloutProps {
  refusal: ManualSaveRefusal;
  onMoveTo: (at: Point) => void;
}

interface RefusalFacts {
  messageKey: MessageKey;
  suggestion: Point | null;
  detail: string | null;
}

export type {
  BuildManualSave, BuildOutcomeProps, BuildState, FacingChoice, ManualForm, ManualSaveDialogProps, ManualSaveParams,
  ManualSaveState, PlaceFieldsProps, PositionMode, RefusalCalloutProps, RefusalFacts, ScreenRow, SetManualField,
};
