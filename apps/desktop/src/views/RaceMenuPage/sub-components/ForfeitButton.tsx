/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { AskButton } from '@app/compounds/AskButton';

const ForfeitButton = ({ onForfeit }: { onForfeit: () => void }) => {
  const t = useT();
  return <AskButton label={t('race:forfeit.button')} title={t('race:forfeit.title')} message={t('race:forfeit.message')} onConfirm={onForfeit} />;
};

export { ForfeitButton };
