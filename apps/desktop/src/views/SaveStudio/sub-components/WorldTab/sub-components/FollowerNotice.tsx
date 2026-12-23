/* @layer renderer-components @kind component */
import { Button, Callout } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { missingFollowerEvent } from '../behavior/missing-follower-event';
import type { FollowerNoticeProps } from '../WorldTab.type';

/** Says that the follower of the draft comes from an event the ledger does not record. It warns and blocks nothing. */
const FollowerNotice = ({ block, onGoTo, tabOf }: FollowerNoticeProps) => {
  const t = useT();
  const event = missingFollowerEvent(block);
  if (event === null) return null;
  const { name, ledgerFieldId } = event;
  const tab = tabOf(ledgerFieldId);

  return (
    <Callout
      tone="warning"
      title={t('save-studio-world:follower.warning.title')}
      action={tab !== null && (
        <Button variant="secondary" size="xs" onClick={() => onGoTo(ledgerFieldId)}>
          {t('save-studio-world:follower.warning.go', { tab: tab.label })}
        </Button>
      )}
    >
      {t('save-studio-world:follower.warning.text', { event: name })}
    </Callout>
  );
};

export { FollowerNotice };
