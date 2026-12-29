/* @layer renderer-components @kind component */
import { SettingsLayout, useT } from '@drizztdourden08/brock-react';
import { Stack, Toggle } from '@drizztdourden08/tessera/primitives';
import { CLASSIC_SETTINGS } from '@rotp/features';
import { raceSettingSections } from '@app/race-draft/race-setting-sections';
import { withRaceSetting } from '@app/race-draft/with-race-setting';
import { isSettingDisabled } from '@app/settings-controls/is-setting-disabled';
import { renderSettingControl } from '@app/settings-controls/render-setting-control';
import type { AppSettings } from '@app/settings.type';
import { useShownRaceSettings } from '../behavior/useShownRaceSettings';
import type { GroupEditorProps } from '../RaceRulesStep.type';
import { GroupPacks } from './GroupPacks';

const GroupEditor = (props: GroupEditorProps) => {
  const t = useT();
  const { group, values, change } = props;
  const { race } = values;
  const shown = useShownRaceSettings(race.settings);
  const isOwn = race.ownGroups.includes(group);
  const setOwn = (own: boolean): void => change({ ownGroups: own ? [...race.ownGroups, group] : race.ownGroups.filter((other) => other !== group) });

  return (
    <Stack gap="md">
      <Toggle checked={isOwn} onChange={setOwn} label={t('race:line.own')} description={t('race:own.description')} />
      {!isOwn && (
        <>
          <GroupPacks {...props} shown={shown} />
          <SettingsLayout<AppSettings>
            sections={raceSettingSections(group)}
            settings={shown}
            defaults={{ ...shown, ...CLASSIC_SETTINGS }}
            onChange={(patch) => change({ settings: withRaceSetting(shown, patch) })}
            renderControl={renderSettingControl}
            isDisabled={isSettingDisabled}
          />
        </>
      )}
    </Stack>
  );
};

export { GroupEditor };
