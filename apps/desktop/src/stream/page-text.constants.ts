/* @layer renderer-app @kind constants */
import { createI18n } from '@drizztdourden08/brock-core/i18n';
import { appLocales } from '../../.brock/locales';

const PAGE_TEXT = createI18n({ base: appLocales.base, layers: appLocales.layers, load: appLocales.load });

export { PAGE_TEXT };
