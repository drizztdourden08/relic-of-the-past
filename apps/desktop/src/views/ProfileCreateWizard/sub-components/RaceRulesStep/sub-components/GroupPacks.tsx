/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import { hostDrawnHud } from '@rotp/features';
import { EMPTY_CHOICE, fromChoice, toChoice } from '@app/empty-choice';
import { playedLanguage } from '@app/profiles/played-language';
import { languageOptions } from '@app/views/DataManager/sub-components/language-options';
import type { GroupPacksProps } from '../RaceRulesStep.type';
import { LayoutChoice } from './LayoutChoice';
import { PackChecks } from './PackChecks';

const GroupPacks = ({ group, values, update, change, languages, msuPacks, shown }: GroupPacksProps) => {
  const t = useT();
  const { race, language, msuPack } = values;
  switch (group) {
    case 'language':
      return (
        <Field label={t('wizards:profile.profile.language')}>
          <Select value={playedLanguage(language)} onChange={(next) => update({ language: next })} options={languageOptions(languages, t)} />
        </Field>
      );
    case 'music':
      return (
        <Field label={t('wizards:profile.profile.msu-pack')}>
          <Select
            value={toChoice(msuPack)}
            onChange={(choice) => update({ msuPack: fromChoice(choice) })}
            options={[{ value: EMPTY_CHOICE, label: t('wizards:profile.none') }, ...msuPacks.map(({ name }) => ({ value: name, label: name }))]}
          />
        </Field>
      );
    case 'names':
      return <PackChecks kind="names" chosen={race.namePacks} onChange={(namePacks) => change({ namePacks })} />;
    case 'sprite':
      return <PackChecks kind="sprite" chosen={race.spritePacks} onChange={(spritePacks) => change({ spritePacks })} />;
    case 'hud':
      return hostDrawnHud(shown.hudStyle) ? <LayoutChoice value={race.hudLayout} onChange={(hudLayout) => change({ hudLayout })} /> : null;
    case 'gameplay':
    case 'picture':
      return null;
  }
};

export { GroupPacks };
