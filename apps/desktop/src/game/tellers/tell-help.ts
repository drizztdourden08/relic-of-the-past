/* @layer bridge-wasm @kind logic */
import type { TellerHelp } from '@rotp/randomizer';
import { useToldStore } from '@app/stores/told-store';
import type { TellerSpot } from './tellers.type';

const tellHelp = (help: TellerHelp, { check, isMajor }: TellerSpot): void => {
  const { add } = useToldStore.getState();
  if (help === 'clear') add({ named: [check] });
  if (help === 'hint') add({ kinds: { [check]: isMajor ? 'important' : 'other' } });
};

export { tellHelp };
