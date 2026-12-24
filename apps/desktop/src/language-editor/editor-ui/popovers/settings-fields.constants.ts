/* @layer renderer-components @kind constants */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SelectOption } from '@drizztdourden08/tessera/primitives';
import { EMPTY_CHOICE } from '@app/empty-choice';

const autoOptionOf = (t: I18n['t']): SelectOption => ({ value: EMPTY_CHOICE, label: t('language-editor:settings.automatic') });

export { autoOptionOf };
