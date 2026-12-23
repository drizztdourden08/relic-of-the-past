/* @layer renderer-components @kind logic */
const TEXT_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

const isTextEntry = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement && (TEXT_TAGS.has(target.tagName) || target.isContentEditable);

export { isTextEntry };
