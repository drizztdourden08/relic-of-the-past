/* @layer renderer-components @kind component */
import { Button, Field, Stack, Text, TextInput } from '@drizztdourden08/tessera/primitives';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { NAME_MAX } from './ManualSaveDialog.constants';
import { useManualSave } from './behavior/useManualSave';
import { BuildOutcome } from './sub-components/BuildOutcome';
import { PlaceFields } from './sub-components/PlaceFields';
import type { ManualSaveDialogProps } from './ManualSaveDialog.type';

/** The manual save dialog: a screen, a position, a facing and a name, then the build and its outcome. */
const ManualSaveDialog = ({ open, block, presetName, fileName, onBuild, onClose }: ManualSaveDialogProps) => {
  const t = useT();
  const { form, state, canBuild, set, moveTo, build } = useManualSave({ block, presetName, fileName, onBuild });
  const building = state.phase === 'building';
  const built = state.phase === 'done' && state.result.ok;

  const actions = (
    <>
      <Button variant="tertiary" disabled={building} onClick={onClose}>
        {t(built ? 'save-studio-manual:close' : 'save-studio:dialog.cancel')}
      </Button>
      <Button variant="primary" disabled={!canBuild} onClick={() => { void build(); }}>
        {t(building ? 'save-studio-manual:building' : 'save-studio-manual:build')}
      </Button>
    </>
  );

  return (
    <DialogShell open={open} onClose={onClose} dismissable={!building} size="md" title={t('save-studio-manual:title')} actions={actions}>
      <Stack gap="md">
        <Text tone="muted">{t('save-studio-manual:intro')}</Text>
        <PlaceFields form={form} disabled={building} onSet={set} />
        <Field label={t('save-studio-manual:name.label')} hint={t('save-studio-manual:name.hint')}>
          <TextInput
            type="text"
            value={form.name}
            maxLength={NAME_MAX}
            aria-label={t('save-studio-manual:name.label')}
            disabled={building}
            onChange={(event) => set('name', event.target.value)}
          />
        </Field>
        <BuildOutcome state={state} onMoveTo={moveTo} />
      </Stack>
    </DialogShell>
  );
};

export { ManualSaveDialog };
