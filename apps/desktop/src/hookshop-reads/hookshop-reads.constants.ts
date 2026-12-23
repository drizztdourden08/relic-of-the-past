/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { HookshopFailure } from './hookshop-reads.type';

const NO_CATALOG: HookshopFailure = { ok: false, error: msg('views-store:catalog.unavailable'), signedOut: false };

export { NO_CATALOG };
