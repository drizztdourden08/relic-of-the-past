/* @layer renderer-app @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button } from '@drizztdourden08/tessera/primitives';
import { DEFAULT_FUNCTION_MAPPINGS } from '@rotp/features';
import { InputGlyph } from '@app/compounds/InputGlyph';
import { resolveFunctionMappingIcon } from '@app/game';
import { openControls } from '@app/settings-nav/open-controls';
import { KeyedControlRow } from '../KeyedControlRow';
import type { ControlContext } from '../settings-controls.type';
import './SwipeKeyRow.css';

const SwipeKeyRow = ({ settings, disabled }: ControlContext) => {
  const t = useT();
  const isOurs = ({ action }: { action: string }): boolean => action === 'original-picture';
  const mapping = settings.functionMappings?.find(isOurs) ?? DEFAULT_FUNCTION_MAPPINGS.find(isOurs);
  const control = (
    <Box className="swipe-key-row">
      {mapping && mapping.binding.type !== 'none' && (
        <InputGlyph binding={mapping.binding} icon={mapping.icon ?? resolveFunctionMappingIcon(mapping)} showLabel={false} />
      )}
      <Button variant="secondary" size="sm" onClick={openControls}>{t('settings-graphics:picture-swipe-key.change')}</Button>
    </Box>
  );
  return <KeyedControlRow settingKey="pictureSwipeKey" input={{ kind: 'custom', control }} disabled={disabled} />;
};

export { SwipeKeyRow };
