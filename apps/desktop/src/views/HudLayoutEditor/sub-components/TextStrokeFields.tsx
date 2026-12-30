/* @layer renderer-components @kind component */
import { Flex, Toggle } from '@drizztdourden08/tessera/primitives';
import { PaintField } from './PaintField';
import { ValueField } from './ValueField';
import { LINE_START } from './TextStrokeFields.constants';
import type { TextStrokeFieldsProps } from './TextStrokeFields.type';
import { useT } from '@drizztdourden08/brock-react';

const TextStrokeFields = (props: TextStrokeFieldsProps) => {
  const t = useT();
  const { spec, line = 'stroke', onChange, scope, insideRepeat } = props;
  const drawn = spec[line];
  const label = line === 'stroke' ? t('hud-editor:text-stroke-fields.label.stroke') : t('hud-editor:text-stroke-fields.label.underline');

  return (
    <>
      <Toggle size="sm" checked={drawn !== undefined} label={label} onChange={(on) => onChange({ [line]: on ? LINE_START[line] : undefined })} />
      {drawn && (
        <Flex direction="column" gap="2xs" className="hud-inspect__nested">
          <ValueField label={t('hud-editor:text-stroke-fields.label.width')} value={drawn.width} onChange={(width) => onChange({ [line]: { ...drawn, width } })} scope={scope} insideRepeat={insideRepeat} min={0} />
          <PaintField label={t('hud-editor:text-stroke-fields.label.colour')} value={drawn.color} onChange={(color) => onChange({ [line]: { ...drawn, color } })} scope={scope} insideRepeat={insideRepeat} />
        </Flex>
      )}
    </>
  );
};

export { TextStrokeFields };
