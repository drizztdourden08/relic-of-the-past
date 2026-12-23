/* @layer renderer-components @kind logic */
import { fieldById } from '@rotp/game-core';
import type { StudioTabDef } from './studio-tab.type';

/** The first tab, in tab order, that edits the field. */
const tabOfField = (tabs: readonly StudioTabDef[], fieldId: string): string | null => {
  const field = fieldById(fieldId);
  if (field === null) return null;
  const owner = [...tabs].sort((a, b) => a.order - b.order).find((tab) => tab.Component !== null && tab.owns(field));
  return owner?.id ?? null;
};

export { tabOfField };
