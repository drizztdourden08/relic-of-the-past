/* @layer renderer-app @kind logic */
import { log } from '@app/log-bus';

const tellOfLostWishes = (modId: string, count: number): void => {
  log.app(`The mod ${modId} asked for ${count} more things than can wait until Link is free. They are left out.`, 'warn');
};

export { tellOfLostWishes };
