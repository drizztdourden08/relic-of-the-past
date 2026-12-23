/* @layer renderer-components @kind hook */
import { SET_PREFIXES } from './kept-text.constants';
import { useUnkeptStore } from './useUnkeptStore';

const useUnkeptText = (id: string | null): boolean => useUnkeptStore(({ keys }) => (
  id !== null && SET_PREFIXES.some((prefix) => keys.includes(`${prefix}${id}`))
));

export { useUnkeptText };
