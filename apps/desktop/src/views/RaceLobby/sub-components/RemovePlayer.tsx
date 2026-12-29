/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { ConfirmIconButton } from '@drizztdourden08/tessera/composites';
import { Icon } from '@drizztdourden08/tessera/primitives';
import type { RemovePlayerProps } from '../RaceLobby.type';

const RemovePlayer = ({ member, onRemove }: RemovePlayerProps) => {
  const t = useT();
  const label = t('race-lobby:action.remove');
  return <ConfirmIconButton icon={<Icon name="x" />} label={label} confirmLabel={label} cancelLabel={t('race-lobby:action.keep')} onConfirm={() => onRemove(member)} />;
};

export { RemovePlayer };
