/* @layer renderer-components @kind component */
import { Callout } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { RefusalCallout } from './RefusalCallout';
import type { BuildOutcomeProps } from '../ManualSaveDialog.type';

/** The outcome of the last build: the name the save went under, or why none was written. */
const BuildOutcome = ({ state, onMoveTo }: BuildOutcomeProps) => {
  const t = useT();
  if (state.phase !== 'done') return null;
  const { result } = state;
  if (!result.ok) return <RefusalCallout refusal={result} onMoveTo={onMoveTo} />;

  return (
    <Callout tone="success" title={t('save-studio-manual:done.title')}>
      {t('save-studio-manual:done.message', { name: result.save.name })}
    </Callout>
  );
};

export { BuildOutcome };
