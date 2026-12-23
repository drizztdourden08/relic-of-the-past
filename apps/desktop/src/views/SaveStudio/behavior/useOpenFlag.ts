/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';

/** Whether a dialog of the studio is open, with the two calls that open and close it. */
const useOpenFlag = () => {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);

  return { open, show, hide };
};

export { useOpenFlag };
