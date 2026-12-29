/* @layer renderer-appshell @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { WidgetDisabledState } from '@drizztdourden08/tessera/composites';
import type { RaceSetup } from '@rotp/run-record';
import { RACE_ROUTE } from '@app/game/race/race-route.constants';

const raceWidgetLock = (id: string, race: RaceSetup | undefined, text: (value: Text) => string): WidgetDisabledState | null =>
  (race === undefined || race.widgets.includes(id) ? null : { message: text(msg('race:lock.widget')), settingId: RACE_ROUTE });

export { raceWidgetLock };
