/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Button, Text } from '@drizztdourden08/tessera/primitives';
import { DialogShell } from '@drizztdourden08/tessera/composites';
import type { ReplacePackQuestionProps } from './ReplacePackQuestion.type';

const ReplacePackQuestion = ({ question }: ReplacePackQuestionProps) => {
  const { title, answer } = question;
  const t = useT();
  const handleCancel = useCallback(() => answer(null), [answer]);
  const handleBoth = useCallback(() => answer('both'), [answer]);
  const handleReplace = useCallback(() => answer('replace'), [answer]);

  const actions = (
    <>
      <Button variant="tertiary" onClick={handleCancel}>{t('data-manager:names-packs.cancel')}</Button>
      <Button variant="secondary" onClick={handleBoth}>{t('data-manager:names-packs.keep-both')}</Button>
      <Button variant="primary" onClick={handleReplace}>{t('data-manager:names-packs.replace')}</Button>
    </>
  );

  return (
    <DialogShell open={title !== null} onClose={handleCancel} size="md" title={t('data-manager:names-packs.replace-title')} actions={actions}>
      <Text as="p">{t('data-manager:names-packs.replace-message', { name: title ?? '' })}</Text>
    </DialogShell>
  );
};

export { ReplacePackQuestion };
