/* @layer renderer-components @kind logic */
import { withoutBreakCodes } from '@rotp/languages';

const shownTextOf = (text: string): string => {
  const shown = withoutBreakCodes(text);
  return shown === text.trim() ? text : shown;
};

export { shownTextOf };
