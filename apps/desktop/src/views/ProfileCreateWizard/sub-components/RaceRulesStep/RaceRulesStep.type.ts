/* @layer renderer-components @kind types */
import type { RaceDraft, RaceLineId } from '@app/race-draft';
import type { AppSettings } from '@app/settings.type';
import type { ProfileCreateWizardProps, ProfileWizardValues, UpdateValues } from '../../ProfileCreateWizard.type';

interface RaceRulesStepProps extends Pick<ProfileCreateWizardProps, 'languages' | 'msuPacks'> {
  values: ProfileWizardValues;
  update: UpdateValues;
}

interface RaceEditorProps extends RaceRulesStepProps {
  change: (patch: Partial<RaceDraft>) => void;
}

interface RaceRuleDialogProps extends RaceEditorProps {
  line: RaceLineId | null;
  onClose: () => void;
}

interface GroupEditorProps extends RaceEditorProps {
  group: Exclude<RaceLineId, 'rules'>;
}

interface GroupPacksProps extends GroupEditorProps {
  shown: AppSettings;
}

interface LayoutChoiceProps {
  value: string | null;
  onChange: (layoutId: string) => void;
}

interface PackChecksProps {
  kind: 'names' | 'sprite';
  chosen: readonly string[];
  onChange: (ids: string[]) => void;
}

interface PackChoice {
  id: string;
  name: string;
}

interface WidgetChange {
  offered: readonly string[];
  held: readonly string[];
  id: string;
  isOn: boolean;
}

export type { GroupEditorProps, GroupPacksProps, LayoutChoiceProps, PackChecksProps, PackChoice, RaceEditorProps, RaceRuleDialogProps, RaceRulesStepProps, WidgetChange };
