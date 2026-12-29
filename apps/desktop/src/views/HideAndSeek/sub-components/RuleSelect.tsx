/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import { ruleValueText } from '@app/hide-draft';
import type { RuleSelectProps } from './RuleSelect.type';

const RuleSelect = ({ choice, rules, onChange }: RuleSelectProps) => {
  const t = useT();
  const { id, values, read, write } = choice;
  const value = read(rules);
  const offered = values.includes(value) ? values : [value, ...values];
  return (
    <Field label={t(`hide-and-seek:rule.${id}`)}>
      <Select
        value={value}
        onChange={(next) => onChange(write(rules, next))}
        options={offered.map((one) => ({ value: one, label: ruleValueText(choice, one, t) }))}
      />
    </Field>
  );
};

export { RuleSelect };
