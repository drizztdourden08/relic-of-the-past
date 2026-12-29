/* @layer renderer-components @kind component */
import { useState } from 'react';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { Button } from '@drizztdourden08/tessera/primitives';
import type { AskButtonProps } from './AskButton.type';

const AskButton = ({ label, title, message, onConfirm }: AskButtonProps) => {
  const [asking, setAsking] = useState(false);
  const handleConfirm = (): void => {
    setAsking(false);
    onConfirm();
  };
  return (
    <>
      <Button variant="danger" onClick={() => setAsking(true)}>{label}</Button>
      <Dialog open={asking} variant="danger" title={title} message={message} confirmLabel={label} onConfirm={handleConfirm} onCancel={() => setAsking(false)} />
    </>
  );
};

export { AskButton };
