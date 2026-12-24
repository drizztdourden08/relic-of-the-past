/* @layer renderer-components @kind component */
import { Button, Callout, EmptyState, Flex } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { EmptyFileProps } from '../FileTab.type';

const EmptyFile = ({ damaged, writable, onCreate, onImport, onErase }: EmptyFileProps) => {
  const t = useT();

  const actions = (
    <Flex gap="xs" justify="center" wrap>
      {!damaged && (
        <Button variant="primary" size="sm" disabled={!writable} onClick={onCreate}>{t('save-studio:slot.new')}</Button>
      )}
      <Button variant="secondary" size="sm" disabled={!writable} onClick={onImport}>{t('save-studio:file.import')}</Button>
      {damaged && (
        <Button variant="danger" size="sm" disabled={!writable} onClick={onErase}>{t('save-studio:file.erase')}</Button>
      )}
    </Flex>
  );

  return (
    <>
      {damaged && <Callout tone="danger">{t('save-studio:file.damaged')}</Callout>}
      <EmptyState message={damaged ? t('save-studio:file.damaged-hint') : t('save-studio:file.empty')} action={actions} />
    </>
  );
};

export { EmptyFile };
