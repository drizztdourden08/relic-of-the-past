/* @layer renderer-components @kind component */
import { Button, EmptyState, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { useT } from '@drizztdourden08/brock-react';
import { StudioSection } from '@app/studio';
import { changeLabel } from '../../behavior/change-label';
import { linkedText } from '../../behavior/linked-text';
import { CHANGE_LIST_SHAPE, WARNING_LIST_SHAPE } from './ChangesPanel.constants';
import { WarningRow } from './sub-components/WarningRow';
import type { ChangesPanelProps } from './ChangesPanel.type';

const ChangesPanel = ({ changes, warnings, readOnly, onRevert, onClear, onGoTo }: ChangesPanelProps) => {
  const t = useT();

  const revert = (
    <Button variant="ghost" size="xs" disabled={readOnly || changes.length === 0} onClick={onRevert}>
      {t('save-studio-changes:changes.revert-all')}
    </Button>
  );

  return (
    <Stack gap="md">
      <StudioSection title={t('save-studio-changes:changes.title')} action={revert}>
        {changes.length === 0 ? <EmptyState size="sm" message={t('save-studio-changes:changes.empty')} /> : (
          <ListItemList label={t('save-studio-changes:changes.title')} count={changes.length} shape={CHANGE_LIST_SHAPE}>
            {changes.map((change) => (
              <ListItemRow
                key={change.id}
                name={changeLabel(change)}
                meta={change.linked.length === 0 ? undefined : (
                  <Stack gap="2xs">
                    {change.linked.map((write) => (
                      <Text key={write.offset} variant="caption" tone="muted">{linkedText(write)}</Text>
                    ))}
                  </Stack>
                )}
              />
            ))}
          </ListItemList>
        )}
      </StudioSection>
      <StudioSection title={t('save-studio-changes:warnings.title')}>
        {warnings.length === 0 ? <EmptyState size="sm" message={t('save-studio-changes:warnings.empty')} /> : (
          <ListItemList label={t('save-studio-changes:warnings.title')} count={warnings.length} shape={WARNING_LIST_SHAPE}>
            {warnings.map((warning) => (
              <WarningRow
                key={`${warning.code}:${warning.fieldId ?? warning.offset}`}
                warning={warning}
                readOnly={readOnly}
                onClear={onClear}
                onGoTo={onGoTo}
              />
            ))}
          </ListItemList>
        )}
      </StudioSection>
    </Stack>
  );
};

export { ChangesPanel };
