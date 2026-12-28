/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { NameDialog } from './sub-components/NameDialog';
import type { LayoutNameDialogProps } from './LayoutNameDialog.type';

const LayoutNameDialog = (props: LayoutNameDialogProps) => {
  const t = useT();
  const { naming } = props;
  const renaming = naming.request?.mode === 'rename';

  return (
    <NameDialog
      naming={naming}
      title={renaming ? t('hud-editor:name.rename.title') : t('hud-editor:name.save-as.title')}
      message={renaming ? t('hud-editor:name.rename.message') : t('hud-editor:name.save-as.message')}
      confirmLabel={renaming ? t('hud-editor:titlebar.rename') : t('hud-editor:preset-bar.text.save')}
      placeholder={t('hud-editor:preset-bar.placeholder.layout-name')}
      fieldLabel={t('hud-editor:preset-bar.aria.layout-name')}
    />
  );
};

export { LayoutNameDialog };
