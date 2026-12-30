/* @layer renderer-components @kind logic */
import type { OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';
import { homeTrouble } from '@app/home-link';

const withHomeTrouble = (notice: OnlineNotice): OnlineNotice => {
  const message = homeTrouble.text();
  return message === null ? notice : { ...notice, text: message.key, lines: [{ message }] };
};

export { withHomeTrouble };
