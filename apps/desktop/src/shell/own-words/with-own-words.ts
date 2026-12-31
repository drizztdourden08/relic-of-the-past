/* @layer renderer-app @kind logic */
import type { AppLocales } from '@drizztdourden08/brock-react';
import { OWN_WORDS } from './own-words.constants';

const withOwnWords = (locales: AppLocales): AppLocales => ({ ...locales, layers: [...locales.layers, OWN_WORDS] });

export { withOwnWords };
