/* @layer renderer-components @kind logic */
import { TEXT_TAGS } from './is-text-entry.constants';

const isTextEntry = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement && (TEXT_TAGS.has(target.tagName) || target.isContentEditable);

export { isTextEntry };
