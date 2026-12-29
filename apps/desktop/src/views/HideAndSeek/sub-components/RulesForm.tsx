/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Card, SegmentedControl, Stack } from '@drizztdourden08/tessera/primitives';
import { READY_SETS } from '@rotp/play-modes';
import type { ReadySet } from '@rotp/play-modes';
import { RULE_CHOICES } from '@app/hide-draft';
import { READY_SET_ORDER, RULE_GROUPS } from '../HideAndSeek.constants';
import type { RulesFormProps } from '../HideAndSeek.type';
import { ClueSteps } from './ClueSteps';
import { RuleSelect } from './RuleSelect';
import { WorldRules } from './WorldRules';

const RulesForm = ({ rules, onChange }: RulesFormProps) => {
  const t = useT();
  const set = READY_SET_ORDER.find((name) => JSON.stringify(READY_SETS[name]) === JSON.stringify(rules));
  return (
    <Stack gap="md">
      <SegmentedControl<ReadySet | ''>
        label={t('hide-and-seek:set.label')}
        value={set ?? ''}
        onChange={(name) => { if (name !== '') onChange(READY_SETS[name]); }}
        options={READY_SET_ORDER.map((name) => ({ value: name, label: t(`hide-and-seek:set.${name}`) }))}
      />
      {RULE_GROUPS.map((group) => (
        <Card key={group} title={t(`hide-and-seek:group.${group}`)}>
          <Stack gap="md">
            <Box className="hide-rules__fields">
              {RULE_CHOICES.filter((choice) => choice.group === group)
                .map((choice) => <RuleSelect key={choice.id} choice={choice} rules={rules} onChange={onChange} />)}
              {group === 'picture' && <ClueSteps rules={rules} onChange={onChange} />}
            </Box>
            {group === 'world' && <WorldRules rules={rules} onChange={onChange} />}
          </Stack>
        </Card>
      ))}
    </Stack>
  );
};

export { RulesForm };
