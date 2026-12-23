/* @layer renderer-lib @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';

const ROM_FILE_PATTERN = /\.(sfc|smc)$/i;

const FAILED_PATCHED_IMPORT = msg('errors:language.patched.failed');

const BEFORE_NAMES_FILE = 'variables.before-names.json';

const KEPT_COPY_FILE = 'kept-copy.json';

export { BEFORE_NAMES_FILE, FAILED_PATCHED_IMPORT, KEPT_COPY_FILE, ROM_FILE_PATTERN };
