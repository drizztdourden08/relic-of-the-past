/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { TagPicker, Toggle } from '@drizztdourden08/tessera/primitives';
import { placeName } from '@app/game/record-text';
import { hidingRegions } from '@app/hide-draft';
import { REGION_WORLDS } from '../HideAndSeek.constants';
import type { RulesFormProps } from '../HideAndSeek.type';

const RegionRules = ({ rules, onChange }: RulesFormProps) => {
  const t = useT();
  const { places } = rules;
  const { regions } = places;
  const offered = hidingRegions(rules);
  const choose = (next: readonly string[] | null): void => onChange({ ...rules, places: { ...places, regions: next } });
  return (
    <>
      <Toggle checked={regions === null} onChange={(on) => choose(on ? null : offered.map(({ location }) => location.id))} label={t('hide-and-seek:rule.all-regions')} />
      {regions !== null && (
        <TagPicker<string>
          label={t('hide-and-seek:rule.regions')}
          value={[...regions]}
          groups={REGION_WORLDS.map((side) => ({
            id: side,
            label: t(`hide-and-seek:rule.places.${side}`),
            options: offered.filter(({ world }) => world === side).map(({ location }) => ({ value: location.id, label: placeName(location) })),
          })).filter(({ options }) => options.length > 0)}
          onChange={(next) => { if (next.length > 0) choose(next); }}
        />
      )}
    </>
  );
};

export { RegionRules };
