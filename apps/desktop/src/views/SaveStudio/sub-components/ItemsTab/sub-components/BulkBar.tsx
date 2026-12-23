/* @layer renderer-components @kind component */
import { Button, Flex, Text } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import type { NewChange } from '@rotp/game-core';
import { clearChange } from '../behavior/clear-change';
import { fillChange } from '../behavior/fill-change';
import { maxChange } from '../behavior/max-change';
import type { FieldEditProps } from '../../../behavior/studio-tab.type';

/** The three actions over the whole tab. Each is one change in the log, so one Undo takes it back. */
const BulkBar = ({ block, readOnly, change }: FieldEditProps) => {
  const t = useT();

  const run = (build: (from: Uint8Array) => NewChange | null) => (): void => {
    const next = build(block);
    if (next !== null) change(next);
  };

  return (
    <Flex gap="sm" align="center" wrap>
      <Button variant="secondary" size="sm" disabled={readOnly} onClick={run(fillChange)}>{t('save-studio-items:change.fill')}</Button>
      <Button variant="secondary" size="sm" disabled={readOnly} onClick={run(clearChange)}>{t('save-studio-items:change.clear')}</Button>
      <Button variant="secondary" size="sm" disabled={readOnly} onClick={run(maxChange)}>{t('save-studio-items:change.max')}</Button>
      <Text variant="caption" tone="muted">{t('save-studio-items:bulk.hint')}</Text>
    </Flex>
  );
};

export { BulkBar };
