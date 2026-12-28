/* @layer shared-run @kind constants */
const MANUAL_EVENT = 'manual';

const EVENT_PREFIX = 'event:';

const FIRST_HOST_CODE = 1000;

const HOST_EVENT_CODES: Readonly<Record<string, number>> = {
  escape: 1000,
  'master-sword': 1001,
  'triforce-room': 2000,
};

const FINISH_EVENT = 'triforce-room';

export { EVENT_PREFIX, FINISH_EVENT, FIRST_HOST_CODE, HOST_EVENT_CODES, MANUAL_EVENT };
