/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Button, Icon } from '@drizztdourden08/tessera/primitives';
import type { FileButtonsProps } from '../behavior/editor-bar.type';

const FileButtons = ({ editor, onOpenInBxel }: FileButtonsProps) => {
  const t = useT();
  const { png } = editor;

  return (
    <>
      <Button size="sm" variant="secondary" icon={<Icon name="upload" />} onClick={() => void png.importPng()}>{t('views-sprite-studio:action.importPng')}</Button>
      <Button size="sm" variant="secondary" icon={<Icon name="download" />} onClick={() => void png.savePng()}>{t('views-sprite-studio:action.savePng')}</Button>
      <Button size="sm" variant="secondary" icon={<Icon name="external-link" />} disabled={!onOpenInBxel} onClick={onOpenInBxel}>{t('views-sprite-studio:action.openInBxel')}</Button>
    </>
  );
};

export { FileButtons };
