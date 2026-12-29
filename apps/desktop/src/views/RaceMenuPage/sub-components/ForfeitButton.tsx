/* @layer renderer-components @kind component */
import { useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { Button } from '@drizztdourden08/tessera/primitives';

const ForfeitButton = ({ onForfeit }: { onForfeit: () => void }) => {
  const t = useT();
  const [asking, setAsking] = useState(false);
  const handleConfirm = (): void => {
    setAsking(false);
    onForfeit();
  };
  return (
    <>
      <Button variant="danger" onClick={() => setAsking(true)}>{t('race:forfeit.button')}</Button>
      <Dialog
        open={asking}
        variant="danger"
        title={t('race:forfeit.title')}
        message={t('race:forfeit.message')}
        confirmLabel={t('race:forfeit.button')}
        onConfirm={handleConfirm}
        onCancel={() => setAsking(false)}
      />
    </>
  );
};

export { ForfeitButton };
