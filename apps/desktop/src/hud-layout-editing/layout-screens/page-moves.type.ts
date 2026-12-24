/* @layer renderer-components @kind types */
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import type { LayoutChange, RootPath } from '../layout-roots';

interface PageMove {
  id: string;
  label: MessageKey;
  allowed: boolean;
  change: LayoutChange;
  lands: RootPath;
}

export type { PageMove };
