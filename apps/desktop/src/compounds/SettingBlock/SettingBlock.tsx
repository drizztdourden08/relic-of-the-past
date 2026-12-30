/* @layer renderer-components @kind component */
import { useT, useText } from '@drizztdourden08/brock-react';
import { Box, Disclosure, Text } from '@drizztdourden08/tessera/primitives';
import { OptionGroup } from '@drizztdourden08/tessera/composites';
import { OPEN_PLACE_LIMIT } from './SettingBlock.constants';
import { FieldList } from './sub-components/FieldList';
import { PlaceFields } from './sub-components/PlaceFields';
import type { SettingBlockProps } from './SettingBlock.type';
import './SettingBlock.css';

const SettingBlock = (props: SettingBlockProps) => {
  const { block, setting, presets, onChange } = props;
  const t = useT();
  const text = useText();
  const { label, help, places } = block;
  const common = block.commonIdle?.(setting) === true ? undefined : block.common;
  const problem = block.problem?.(setting) ?? null;

  return (
    <OptionGroup title={text(label)} tone="live" className="setting-block">
      {help !== undefined && <Text className="setting-block__help">{text(help)}</Text>}
      {presets}
      <Box className="setting-block__preview">
        {block.preview(setting).map((line) => {
          const said = text(line);
          return <Text key={said} className="setting-block__line">{said}</Text>;
        })}
        {problem !== null && <Text className="setting-block__line" tone="danger">{text(problem)}</Text>}
      </Box>
      <Disclosure size="sm" summary={t('compounds:setting-block.details')} defaultOpen={places.length <= OPEN_PLACE_LIMIT}>
        {places.length > 0 && <PlaceFields block={block} setting={setting} onChange={onChange} />}
        {common !== undefined && (
          <FieldList
            fields={common}
            values={setting.common}
            onChange={onChange === undefined
              ? undefined
              : (field, value) => onChange({ ...setting, common: { ...setting.common, [field]: value } })}
          />
        )}
      </Disclosure>
    </OptionGroup>
  );
};

export { SettingBlock };
