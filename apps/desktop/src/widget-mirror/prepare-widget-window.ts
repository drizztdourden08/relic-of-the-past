/* @layer renderer-app @kind logic */
import { subscribeWidgetSlice } from '@drizztdourden08/brock-react';
import { registerSessionFactory } from '@drizztdourden08/brock-randomizer/session';
import { usePathGuideStore } from '@app/stores/path-guide-store';
import type { PathGuideShown } from '@app/stores/path-guide-store';
import { useToldStore } from '@app/stores/told-store';
import type { ToldFacts } from '@app/stores/told-store';
import { applyNamesSlice } from './apply-names-slice';
import { applySessionSlice } from './apply-session-slice';
import { applySpriteSlice } from './apply-sprite-slice';
import { applyTrackerSlice } from './apply-tracker-slice';
import { registerWidgetGame } from './register-widget-game';
import { standInSession } from './stand-in-session';
import { MIRROR_SLICE, MIRRORED_MODES } from './widget-mirror.constants';

const prepareWidgetWindow = (): void => {
  registerWidgetGame();
  for (const mode of MIRRORED_MODES) {
    registerSessionFactory({
      mode,
      placementBacked: true,
      gate: () => Promise.resolve(null),
      create: () => standInSession(mode, 'idle'),
    });
  }
  subscribeWidgetSlice(MIRROR_SLICE.sprites, applySpriteSlice);
  subscribeWidgetSlice(MIRROR_SLICE.names, applyNamesSlice);
  subscribeWidgetSlice(MIRROR_SLICE.session, applySessionSlice);
  subscribeWidgetSlice(MIRROR_SLICE.tracker, applyTrackerSlice);
  subscribeWidgetSlice(MIRROR_SLICE.path, (shown: PathGuideShown) => usePathGuideStore.setState(shown));
  subscribeWidgetSlice(MIRROR_SLICE.told, (told: ToldFacts) => useToldStore.setState(told));
};

export { prepareWidgetWindow };
