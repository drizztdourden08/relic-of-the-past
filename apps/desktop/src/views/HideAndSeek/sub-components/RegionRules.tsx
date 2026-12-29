/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Toggle, ToggleGroup } from '@drizztdourden08/tessera/primitives';
import { placeName } from '@app/game/record-text';
import { hidingRegions } from '@app/hide-draft';
import { REGION_WORLDS } from '../HideAndSeek.constants';
import type { RulesFormProps } from '../HideAndSeek.type';

const RegionRules = ({ rules, onChange }: RulesFormProps) => {
  const t = useT();
  const { places } = rules;
  const offered = hidingRegions(rules);
  const chosen = places.regions;
  const choose = (regions: readonly string[] | null): void => onChange({ ...rules, places: { ...places, regions } });
  const chooseIn = (own: readonly string[], next: readonly string[]): void => {
    const regions = [...(chosen ?? []).filter((id) => !own.includes(id)), ...next];
    if (regions.length > 0) choose(regions);
  };
  return (
    <>
      <Toggle checked={chosen === null} onChange={(on) => choose(on ? null : offered.map(({ location }) => location.id))} label={t('hide-and-seek:rule.all-regions')} />
      {chosen !== null && REGION_WORLDS.map((side) => {
        const options = offered.filter(({ world }) => world === side).map(({ location }) => ({ value: location.id as string, label: placeName(location) }));
        const own = options.map(({ value }) => value);
        if (own.length === 0) return null;
        return (
          <ToggleGroup
            key={side} label={t(`hide-and-seek:rule.places.${side}`)} options={options}
            value={own.filter((id) => chosen.includes(id))} onChange={(next) => chooseIn(own, next)}
          />
        );
      })}
    </>
  );
};

export { RegionRules };
