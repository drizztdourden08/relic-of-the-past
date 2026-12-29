/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { AddPresetDialog } from './AddPresetDialog';
import { PresetNameDialog } from './PresetNameDialog';
import type { PresetDialogsProps } from '../OptionPresets.type';

const PresetDialogs = ({ shelf, scope }: PresetDialogsProps) => {
  const t = useT();
  const { question, ask, saveAs, rename, add } = shelf;
  const close = () => ask(null);

  if (question === null) return null;
  if (question.kind === 'add') {
    return <AddPresetDialog scope={scope} onCancel={close} onAdd={(preset) => { add(preset); close(); }} />;
  }
  if (question.kind === 'rename') {
    const { preset } = question;
    return (
      <PresetNameDialog
        title={t('views-randomizer:presets.rename')}
        message={t('views-randomizer:presets.rename.message', { name: preset.name })}
        start={preset.name}
        onCancel={close}
        onName={(name) => { rename(preset.id, name); close(); }}
      />
    );
  }
  return (
    <PresetNameDialog
      title={t('views-randomizer:presets.save')}
      message={t('views-randomizer:presets.save.message')}
      start=""
      onCancel={close}
      onName={(name) => { saveAs(name); close(); }}
    />
  );
};

export { PresetDialogs };
