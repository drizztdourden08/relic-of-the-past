/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import type { HideRules } from '@rotp/play-modes';
import { RULE_CHOICES, ruleValueText } from '@app/hide-draft';

const RulesList = ({ rules }: { rules: HideRules }) => {
  const t = useT();
  return (
    <ListItemList label={t('hide-and-seek:rules.title')}>
      {RULE_CHOICES.map((choice) => (
        <ListItemRow key={choice.id} name={t(`hide-and-seek:rule.${choice.id}`)} columns={[{ primary: ruleValueText(choice, choice.read(rules), t), align: 'end' }]} />
      ))}
      <ListItemRow
        name={t('hide-and-seek:rule.places')}
        columns={[{ primary: rules.places.kinds.map((kind) => t(`hide-and-seek:rule.places.${kind}`)).join(', '), align: 'end' }]}
      />
    </ListItemList>
  );
};

export { RulesList };
