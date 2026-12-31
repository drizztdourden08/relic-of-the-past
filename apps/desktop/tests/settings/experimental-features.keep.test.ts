/* @layer renderer-components @kind test */
import { describe, expect, it } from 'vitest';
import { mergeSettings } from '@rotp/game-core';
import { DEFAULT_SETTINGS } from '@app/settings.constants';
import { experimentalFeaturesEnabled } from '@rotp/features';
import { transformSettingsPatch } from '@app/settings-effects/transform-settings-patch';
import { buildRandomizerConfig, freshRandomizerForm } from '@app/views/DataManager/sub-components/profile-manager/build-randomizer-config';
import type { AppSettings } from '@app/settings.type';

const settings = (part: Partial<AppSettings> = {}): AppSettings => ({
  ...DEFAULT_SETTINGS,
  ...part,
});

describe('experimental feature gate', { tags: ['critical'] }, () => {
  it('requires Developer Mode and the Experimental Features toggle', () => {
    expect(experimentalFeaturesEnabled(settings({ experimentalFeaturesEnabled: true }))).toBe(false);
    expect(experimentalFeaturesEnabled(settings({ developerToolsEnabled: true }))).toBe(false);
    expect(experimentalFeaturesEnabled(settings({ developerToolsEnabled: true, experimentalFeaturesEnabled: true }))).toBe(true);
  });

  it('turns unfinished game settings off when the toggle is switched off', () => {
    const current = settings({ developerToolsEnabled: true, experimentalFeaturesEnabled: true });
    expect(transformSettingsPatch({ developerToolsEnabled: false }, current)).toMatchObject({ experimentalFeaturesEnabled: false });
    expect(mergeSettings({ developerToolsEnabled: false, experimentalFeaturesEnabled: true }).experimentalFeaturesEnabled).toBe(false);
  });

  it('leaves the extra dungeon alone while the toggle is off', () => {
    const current = settings({ developerToolsEnabled: true, experimentalFeaturesEnabled: true, extraDungeon: true });
    expect(transformSettingsPatch({ experimentalFeaturesEnabled: false }, current)).not.toHaveProperty('extraDungeon');
    expect(mergeSettings({ extraDungeon: true }).extraDungeon).toBe(true);
    expect(transformSettingsPatch({ extraDungeon: true }, settings())).toMatchObject({ extraDungeon: true });
  });

  it('leaves the Modern HUD alone while the toggle is off', () => {
    const current = settings({ developerToolsEnabled: true, experimentalFeaturesEnabled: true, hudStyle: 'modern' });
    expect(transformSettingsPatch({ experimentalFeaturesEnabled: false }, current)).not.toHaveProperty('hudStyle');
    expect(mergeSettings({ hudStyle: 'modern' }).hudStyle).toBe('modern');
    expect(transformSettingsPatch({ hudStyle: 'modern' }, settings())).toMatchObject({ hudStyle: 'modern', hudMode: 'enhanced' });
  });

  it('keeps new randomizer profiles local while Experimental Features is off', () => {
    const form = { ...freshRandomizerForm(), enabled: true, mode: 'online' as const, seed: 'my-seed' };
    expect(buildRandomizerConfig(form, false)?.mode).toBe('local');
  });
});
