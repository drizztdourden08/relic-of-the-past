/* @layer renderer-components @kind component */
import { Button, Callout } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { UndoQuestion } from './UndoQuestion';
import type { ChangeNoticeProps } from './names-pane.type';

const ChangeNotice = (props: ChangeNoticeProps) => {
  const { snapshot, outcome } = props;
  const { undoable, failure, undo, dismiss } = snapshot;
  const t = useT();

  if (failure !== null) {
    return (
      <Callout
        tone="danger"
        action={<Button variant="quiet" size="sm" onClick={dismiss}>{t('language-editor:change.dismiss')}</Button>}
      >
        {t('language-editor:change.keep-failed', { message: failure })}
      </Callout>
    );
  }
  if (undoable === null) return null;

  return (
    <Callout
      tone="info"
      action={(
        <>
          <UndoQuestion snapshot={snapshot} />
          <Button variant="secondary" size="sm" onClick={undo}>{t('language-editor:change.undo')}</Button>
          <Button variant="quiet" size="sm" onClick={dismiss}>{t('language-editor:change.dismiss')}</Button>
        </>
      )}
    >
      {undoable === 'convert' && outcome !== null
        ? t('language-editor:convert.done', { applied: outcome.applied, skipped: outcome.skipped })
        : t('language-editor:change.done')}
    </Callout>
  );
};

export { ChangeNotice };
