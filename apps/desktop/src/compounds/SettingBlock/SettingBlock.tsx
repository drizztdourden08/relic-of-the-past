/* @layer renderer-components @kind component */
import { useText } from '@drizztdourden08/brock-react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { OptionGroup } from '@drizztdourden08/tessera/composites';
import { isLedOff } from '@rotp/randomizer';
import { LeadSwitch } from './sub-components/LeadSwitch';
import { SettingDetails } from './sub-components/SettingDetails';
import type { SettingBlockProps } from './SettingBlock.type';
import './SettingBlock.css';

const SettingBlock = (props: SettingBlockProps) => {
  const { block, setting, presets, refusal = null, onChange } = props;
  const text = useText();
  const { label, help } = block;
  const problem = refusal ?? block.problem?.(setting) ?? null;

  return (
    <OptionGroup title={text(label)} tone="live" className="setting-block">
      {help !== undefined && <Text className="setting-block__help">{text(help)}</Text>}
      {presets}
      <LeadSwitch block={block} setting={setting} onChange={onChange} />
      <Box className="setting-block__preview">
        {block.preview(setting).map((line) => {
          const said = text(line);
          return <Text key={said} className="setting-block__line">{said}</Text>;
        })}
        {problem !== null && <Text className="setting-block__line" tone="danger">{text(problem)}</Text>}
      </Box>
      {!isLedOff(block, setting) && <SettingDetails block={block} setting={setting} onChange={onChange} />}
    </OptionGroup>
  );
};

export { SettingBlock };
