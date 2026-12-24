/* @layer renderer-components @kind logic */
import { marksIn } from './marks-in';
import { INPUT_MARK } from './part-edits.constants';

const wholeMark = (value: unknown): string | null => {
  const [name] = typeof value === 'string' ? marksIn(value) : [];
  return name !== undefined && value === `${INPUT_MARK}${name}` ? name : null;
};

export { wholeMark };
