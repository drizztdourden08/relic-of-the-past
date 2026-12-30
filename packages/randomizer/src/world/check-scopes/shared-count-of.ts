/* @layer shared-game @kind logic */
import { EVERY_PERCENT } from './check-scopes.constants';

const sharedCountOf = (total: number, percent: number): number => Math.round((total * percent) / EVERY_PERCENT);

export { sharedCountOf };
