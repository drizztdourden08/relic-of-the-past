/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { defineBootTask } from '@drizztdourden08/brock-react';
import { effectiveStartup } from '@app/startup-options';
import { useStartupOptionsStore } from '@app/stores/startup-options-store';
import { selectStartupProfile } from './startup-profile/select-startup-profile';

export default defineBootTask({
  label: msg('views-game-layer:boot.startup-profile'),
  after: ['profiles'],
  run: async ({ report }) => {
    const options = await useStartupOptionsStore.getState().load();
    const { profile } = effectiveStartup(options);
    if (profile !== null) await selectStartupProfile(profile);
    report(1);
  },
});
