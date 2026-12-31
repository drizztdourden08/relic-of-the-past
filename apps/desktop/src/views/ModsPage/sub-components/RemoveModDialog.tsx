/* @layer renderer-components @kind component */
import { useCallback, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { Checkbox } from '@drizztdourden08/tessera/primitives';
import type { RemoveModDialogProps } from '../ModsPage.type';

const RemoveModDialog = (props: RemoveModDialogProps) => {
  const { name, onRemove, onCancel } = props;
  const t = useT();
  const [keep, setKeep] = useState(true);
  const confirm = useCallback(() => onRemove(keep), [keep, onRemove]);
  return (
    <Dialog open variant="danger" title={t('mods:remove.title', { name })} message={t('mods:remove.note')} confirmLabel={t('mods:remove')} cancelLabel={t('mods:remove.cancel')} onConfirm={confirm} onCancel={onCancel}>
      <Checkbox checked={keep} onChange={setKeep} label={t('mods:remove.keep')} />
    </Dialog>
  );
};

export { RemoveModDialog };
