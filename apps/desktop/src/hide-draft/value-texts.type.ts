/* @layer renderer-app @kind types */
import type { I18n } from '@drizztdourden08/brock-core/i18n';

type ValueText = (id: string, value: string, t: I18n['t']) => string;

export type { ValueText };
