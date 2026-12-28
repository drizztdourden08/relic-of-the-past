/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Field, Select } from '@drizztdourden08/tessera/primitives';
import { EMPTY_CHOICE, fromChoice, toChoice } from '@app/empty-choice';
import { reloadMsuForProfile } from '@app/game/msu-pack-loader';
import { playedLanguage } from '@app/profiles/played-language';
import { updateProfile } from '@app/storage/profile-store';
import { languageOptions } from '../../language-options';
import type { ProfileEditSectionProps } from './profile-detail.type';

const ProfilePackFields = (props: ProfileEditSectionProps) => {
  const t = useT();
  const { profile, languages, msuPacks, onRefresh } = props;

  return (
    <>
      <Field label={t('data-manager:profile-manager.profile-pack-fields.language')}>
        <Select
          value={playedLanguage(profile.language)}
          onChange={async (val) => {
            await updateProfile(profile.id, { language: val || null });
            onRefresh();
          }}
          options={languageOptions(languages, t)}
        />
      </Field>
      <Field label={t('data-manager:profile-manager.profile-pack-fields.msu-pack')}>
        <Select
          value={toChoice(profile.msuPack)}
          onChange={async (val) => {
            await updateProfile(profile.id, { msuPack: fromChoice(val) || null });
            await reloadMsuForProfile(profile.id);
            onRefresh();
          }}
          options={[
            { value: EMPTY_CHOICE, label: t('data-manager:profile-manager.profile-pack-fields.none') },
            ...msuPacks.map((p) => ({ value: p.name, label: p.name })),
          ]}
        />
      </Field>
    </>
  );
};

export { ProfilePackFields };
