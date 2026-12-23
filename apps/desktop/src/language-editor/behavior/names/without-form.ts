/* @layer renderer-components @kind logic */
import type { NameValue } from '@rotp/languages';
import { withForm } from './with-form';

const withoutForm = (value: NameValue, form: string): NameValue => withForm(value, form, '');

export { withoutForm };
