/* @layer renderer-lib @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { ScreenAnnotation, ScreenAnnotations } from '@rotp/navigation';
import { FILLED_KINDS } from './stream-stores.constants';

const unopened = ({ kind, state }: ScreenAnnotation): boolean => FILLED_KINDS.has(kind) && state !== 'done';

const maskedItem = (item: ScreenAnnotation): ScreenAnnotation =>
  (unopened(item) ? { ...item, label: msg('nav-labels:label.chest'), detail: undefined } : item);

const maskAnnotations = ({ annotations }: { annotations: ScreenAnnotations[] }): { annotations: ScreenAnnotations[] } => ({
  annotations: annotations.map((screen) => ({ ...screen, items: screen.items.map(maskedItem) })),
});

export { maskAnnotations };
