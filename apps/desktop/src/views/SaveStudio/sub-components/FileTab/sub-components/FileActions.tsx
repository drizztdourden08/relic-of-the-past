/* @layer renderer-components @kind component */
import { Button, Flex } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { FileActionsProps } from '../FileTab.type';

const FileActions = ({ writable, busy, onDuplicate, onImport, onErase, onManualSave }: FileActionsProps) => {
  const t = useT();

  return (
    <Flex gap="xs" wrap>
      <Button variant="secondary" size="sm" disabled={busy} onClick={onDuplicate}>{t('save-studio:file.duplicate')}</Button>
      <Button variant="secondary" size="sm" disabled={!writable} onClick={onImport}>{t('save-studio:file.import')}</Button>
      <Button variant="secondary" size="sm" disabled={busy} onClick={onManualSave}>{t('save-studio-manual:open')}</Button>
      <Button variant="danger" size="sm" disabled={!writable} onClick={onErase}>{t('save-studio:file.erase')}</Button>
    </Flex>
  );
};

export { FileActions };
