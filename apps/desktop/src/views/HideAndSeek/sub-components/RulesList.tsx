/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ListItemList, ListItemRow } from '@drizztdourden08/tessera/composites';
import { all } from '@rotp/game-data';
import type { HideRules } from '@rotp/play-modes';
import { placeName } from '@app/game/record-text';
import { RULE_CHOICES } from '@app/hide-draft';

const regionNames = (ids: readonly string[]): string => all('location').filter(({ id }) => ids.includes(id)).map(placeName).join(', ');

const RulesList = ({ rules }: { rules: HideRules }) => {
  const t = useT();
  const { kinds, regions } = rules.places;
  return (
    <ListItemList label={t('hide-and-seek:rules.title')}>
      {RULE_CHOICES.map((choice) => (
        <ListItemRow key={choice.id} name={t(`hide-and-seek:rule.${choice.id}`)} columns={[{ primary: choice.tell(rules, t), align: 'end' }]} />
      ))}
      <ListItemRow
        name={t('hide-and-seek:rule.places')}
        columns={[{ primary: kinds.map((kind) => t(`hide-and-seek:rule.places.${kind}`)).join(', '), align: 'end' }]}
      />
      <ListItemRow name={t('hide-and-seek:rule.regions')} columns={[{ primary: regions === null ? t('hide-and-seek:rule.all-regions') : regionNames(regions), align: 'end' }]} />
    </ListItemList>
  );
};

export { RulesList };
