/* @layer renderer-components @kind logic */
import { NUMBER, PANELS_ROOT } from './page-trail.constants';

const pageTrail = (key: string): readonly number[] => (
  key.startsWith(PANELS_ROOT) ? [] : key.split('.').filter((step) => NUMBER.test(step)).map(Number)
);

export { pageTrail };
