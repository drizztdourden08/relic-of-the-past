/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import { newFilling } from '@app/hud-layout-editing/new-node';
import { CONTROL_GROUNDS } from './ControlsContent.constants';
import type { ControlsContentProps } from './ControlsContent.type';
import { LookReference } from './LookReference';

const ControlsContent = (props: ControlsContentProps) => {
  const { spec, onChange, glyphPacks, onSelectNode } = props;
  const t = useT();

  return (
    <Box className="hud-inspect__group">
      <LookReference
        label={t('hud-editor:controls-content.button')} look={spec.button} glyphPacks={glyphPacks} onSelectNode={onSelectNode}
      />
      {CONTROL_GROUNDS.map(({ field, label, add, remove }) => {
        const look = spec[field];
        if (!look) {
          return (
            <Button key={field} size="sm" variant="ghost" onClick={() => onChange({ [field]: newFilling({ type: 'spacer' }) })}>
              {t(add)}
            </Button>
          );
        }
        return (
          <Box key={field} className="hud-inspect__group">
            <LookReference label={t(label)} look={look} glyphPacks={glyphPacks} onSelectNode={onSelectNode} />
            <Button size="sm" variant="ghost" onClick={() => onChange({ [field]: undefined })}>{t(remove)}</Button>
          </Box>
        );
      })}
    </Box>
  );
};

export { ControlsContent };
