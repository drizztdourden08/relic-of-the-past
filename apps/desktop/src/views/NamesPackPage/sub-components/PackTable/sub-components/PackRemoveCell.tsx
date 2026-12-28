/* @layer renderer-components @kind component */
import { useCallback } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { ConfirmIconButton } from '@drizztdourden08/tessera/composites';
import { Icon } from '@drizztdourden08/tessera/primitives';
import { withoutVariable } from '../../../behavior/without-variable';
import type { PackRemoveCellProps } from '../PackTable.type';

const PackRemoveCell = ({ row, onChange }: PackRemoveCellProps) => {
  const t = useT();
  const { key, label } = row;
  const remove = useCallback(() => onChange((from) => withoutVariable(from, key)), [onChange, key]);

  return (
    <ConfirmIconButton
      size="xs"
      icon={<Icon name="trash-2" />}
      label={t('language-editor:names.remove', { name: label })}
      confirmLabel={t('language-names:page.remove')}
      cancelLabel={t('language-editor:names.new-cancel')}
      onConfirm={remove}
    />
  );
};

export { PackRemoveCell };
