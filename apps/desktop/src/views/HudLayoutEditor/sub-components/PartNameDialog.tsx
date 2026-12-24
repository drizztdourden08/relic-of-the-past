/* @layer renderer-components @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { NameDialog } from './LayoutNameDialog';
import type { PartNameDialogProps } from './PartNameDialog.type';

const PartNameDialog = (props: PartNameDialogProps) => {
  const t = useT();
  const { naming } = props;
  const renaming = naming.request?.mode === 'rename';

  return (
    <NameDialog
      naming={naming}
      title={renaming ? t('hud-editor:part-name.rename.title') : t('hud-editor:parts.make')}
      message={renaming ? t('hud-editor:part-name.rename.message') : t('hud-editor:part-name.make.message')}
      confirmLabel={renaming ? t('hud-editor:parts.rename') : t('hud-editor:parts.make')}
      placeholder={t('hud-editor:part-name.label')}
      fieldLabel={t('hud-editor:part-name.label')}
    >
      <Text className="hud-editor__hint">{t('hud-editor:part-name.rule')}</Text>
    </NameDialog>
  );
};

export { PartNameDialog };
