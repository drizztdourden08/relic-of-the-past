/* @layer packages @kind constants */
import { APP_CALLS } from '../../reference/calls/app-calls.constants';
import type { CallEntries } from '../../reference/calls/call-entry.type';
import { PAGE_CALLS } from '../../reference/calls/page-calls.constants';
import { RULE_CALLS } from '../../reference/calls/rule-calls.constants';

const CALLS = new Map<string, readonly [front: string, entries: CallEntries]>([['app', ['app.', APP_CALLS]], ['page', ['page.', PAGE_CALLS]], ['rules', ['', RULE_CALLS]]]);

export { CALLS };
