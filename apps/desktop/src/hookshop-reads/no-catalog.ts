/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { textOf } from '@app/shell/text-bridge';

const noCatalog = () => ({ ok: false, error: textOf(msg('views-store:unavailable')), signedOut: false } as const);

export { noCatalog };
