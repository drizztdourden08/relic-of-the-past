/* @layer renderer-components @kind logic */
import { NUMBER } from './page-trail.constants';

const pageTrail = (key: string): readonly number[] =>
  key.split('.').filter((step) => NUMBER.test(step)).map(Number);

export { pageTrail };
