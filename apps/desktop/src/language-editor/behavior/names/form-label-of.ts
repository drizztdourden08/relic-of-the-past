/* @layer renderer-components @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { FormSpec } from '@rotp/languages';
import { FORM_LABELS } from './form-labels.constants';

const formLabelOf = ({ id, label }: FormSpec): Text => FORM_LABELS[id] ?? label;

export { formLabelOf };
