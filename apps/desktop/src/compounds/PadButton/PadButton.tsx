/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, Text } from '@drizztdourden08/tessera/primitives';
import { InputGlyph } from '../InputGlyph';
import type { PadButtonProps } from './PadButton.type';
import './PadButton.css';

const PadButton = ({ label, controls, isHeld = false, ...button }: PadButtonProps) => {
  const t = useT();
  if (controls.length === 0 || button.disabled === true) return <Button {...button}>{label}</Button>;
  return (
    <Button {...button}>
      <Box as="span" className="pad-button">
        {label}
        <Box as="span" className="pad-button__keys">
          {isHeld && <Text className="pad-button__hold">{t('compounds:button-prompt.hold')}</Text>}
          {controls.map(({ binding, icon }, at) => <InputGlyph key={at} binding={binding} icon={icon} showLabel={false} />)}
        </Box>
      </Box>
    </Button>
  );
};

export { PadButton };
