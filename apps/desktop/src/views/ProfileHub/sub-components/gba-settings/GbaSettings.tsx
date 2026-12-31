/* @layer renderer-components @kind component */
import { useMemo, useState } from 'react';
import { SettingsLayout, composeLockCauses, useProfilesStore, useT } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { SearchInput, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { GBA_ENTRIES } from '@rotp/features';
import { DEFAULT_SETTINGS } from '@rotp/game-core';
import { useSecondCartridgeRefresh } from '@app/hooks/useSecondCartridgeRefresh';
import { isSettingDisabled } from '@app/settings-controls/is-setting-disabled';
import { LOCK_CAUSE_PROVIDERS } from '@app/settings-controls/lock-causes';
import { lockOverlay } from '@app/settings-controls/lock-overlay';
import { withOwnRows } from '@app/settings-controls/own-row-sections';
import { renderSettingControl } from '@app/settings-controls/render-setting-control';
import { useSecondCartridgeStore } from '@app/stores/second-cartridge-store';
import { gbaSections } from './behavior/gba-sections';
import { isGbaEntryFree } from './behavior/is-gba-entry-free';
import { isGbaEntryShown } from './behavior/is-gba-entry-shown';
import { GbaPresetRow } from './GbaPresetRow';
import type { GbaSettingsProps } from './gba-settings.type';
import './GbaSettings.css';

const GbaSettings = ({ settings, onChange }: GbaSettingsProps) => {
  const t = useT();
  const [search, setSearch] = useState('');
  useSecondCartridgeRefresh();
  const hasCartridge = useSecondCartridgeStore((state) => state.isImported);
  const isSeed = useProfilesStore((state) => state.active?.randomizer !== undefined);
  const { developerToolsEnabled } = settings;
  const shown = useMemo(() => GBA_ENTRIES.filter((entry) => isGbaEntryShown(entry, { developerToolsEnabled })), [developerToolsEnabled]);
  const free = useMemo(() => shown.filter((entry) => isGbaEntryFree(entry, { hasCartridge, isSeed })), [shown, hasCartridge, isSeed]);
  const sections = useMemo(() => withOwnRows(gbaSections(shown, search.trim(), t)), [shown, search, t]);
  const lockCauseOf = useMemo(() => composeLockCauses(LOCK_CAUSE_PROVIDERS), [hasCartridge]);

  return (
    <Stack gap="lg" align="stretch" className="gba-settings">
      <Text>{t('gba:intro')}</Text>
      <SearchInput value={search} onChange={setSearch} placeholder={t('gba:search')} aria-label={t('gba:search')} />
      <GbaPresetRow settings={settings} onChange={onChange} entries={free} />
      <SettingsLayout
        sections={sections}
        settings={settings}
        defaults={DEFAULT_SETTINGS}
        onChange={onChange}
        renderControl={renderSettingControl}
        isDisabled={isSettingDisabled}
        lockCauseOf={lockCauseOf}
        lockOverlay={lockOverlay}
        emptyMessage={msg('gba:empty')}
      />
    </Stack>
  );
};

export { GbaSettings };
