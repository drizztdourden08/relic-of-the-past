/* @layer renderer-components @kind component */
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { isPartUse } from '@app/hud-layout-editing/part-edits';
import type { PartActionsProps } from './PartActions.type';

const PartActions = (props: PartActionsProps) => {
  const t = useT();
  const { node, actions: { askMake, edit, unpack } } = props;
  const { id } = node;

  if (!isPartUse(node)) {
    return (
      <Box className="hud-inspect__tools">
        <Button size="sm" variant="ghost" onClick={() => askMake(id)}>{t('hud-editor:parts.make')}</Button>
      </Box>
    );
  }
  return (
    <Box className="hud-inspect__tools">
      <Button size="sm" variant="secondary" onClick={() => edit(id)}>{t('hud-editor:parts.edit')}</Button>
      <Button size="sm" variant="ghost" onClick={() => unpack(id)}>{t('hud-editor:parts.unpack')}</Button>
    </Box>
  );
};

export { PartActions };
