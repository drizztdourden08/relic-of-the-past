/* @layer package @kind constants */
import { MINUTE_MS } from '../clock/clock.constants';
import type { HiderPoints } from '../rules/hide-rules.type';
import type { HiderScore } from './points.type';

const HIDER_SCORES: Readonly<Record<HiderPoints, HiderScore>> = {
  'minutes': ({ since, endedAt, found }) => Math.floor(((found[0]?.at ?? endedAt) - since) / MINUTE_MS),
  'never-found': ({ seekers, found }) => seekers.length - found.length,
};

export { HIDER_SCORES };
