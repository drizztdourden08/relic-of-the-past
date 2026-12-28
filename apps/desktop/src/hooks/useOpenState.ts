/* @layer renderer-other @kind hook */
import { useCallback, useState } from 'react';

const useOpenState = () => {
  const [open, setOpen] = useState(false);
  const handleOpen = useCallback(() => setOpen(true), []);
  const handleClose = useCallback(() => setOpen(false), []);
  return { open, handleOpen, handleClose };
};

export { useOpenState };
