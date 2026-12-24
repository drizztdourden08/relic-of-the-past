/* @layer renderer-app @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import type { AppReviewTour } from '@drizztdourden08/brock-react';
import { textOf } from '@app/shell/text-bridge';

const findNamed = (tour: AppReviewTour, selector: string, label: Text, root?: ParentNode): HTMLElement | null => {
  const wanted = textOf(label);
  return tour.findAll(selector, root).find((node) => (node.getAttribute('aria-label') ?? node.textContent.trim()) === wanted) ?? null;
};

export { findNamed };
