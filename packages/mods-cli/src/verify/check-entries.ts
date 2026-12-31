/* @layer packages @kind logic */
import { join } from 'node:path';
import { APP_CALLS } from '../reference/calls/app-calls.constants';
import { PAGE_CALLS } from '../reference/calls/page-calls.constants';
import { RULE_CALLS } from '../reference/calls/rule-calls.constants';
import { appCallsNow, pageCallsNow } from './app-calls-now';
import { ruleCallsNow } from './rule-calls-now';

const BOX_PAGE = 'apps/desktop/public/mod-box/index.html';

const differences = (what: string, now: readonly string[], entries: object): string[] => {
  const written = Object.keys(entries);
  return [
    ...now.filter((name) => !written.includes(name)).map((name) => `${what}: "${name}" exists and has no entry in the guide.`),
    ...written.filter((name) => !now.includes(name)).map((name) => `${what}: "${name}" has an entry in the guide and does not exist.`),
  ];
};

const checkEntries = async (root: string): Promise<string[]> => {
  const page = join(root, BOX_PAGE);
  return [
    ...differences('app', await appCallsNow(page), APP_CALLS),
    ...differences('page', pageCallsNow(page), PAGE_CALLS),
    ...differences('rules', await ruleCallsNow(), RULE_CALLS),
  ];
};

export { checkEntries };
