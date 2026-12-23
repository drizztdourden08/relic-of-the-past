/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';

const useOpenFlag = () => {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const hide = useCallback(() => setOpen(false), []);

  return { open, show, hide };
};

export { useOpenFlag };
