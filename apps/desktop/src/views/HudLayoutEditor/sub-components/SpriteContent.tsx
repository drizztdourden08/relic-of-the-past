/* @layer renderer-components @kind component */
import { Box, Field, NumberInput } from '@drizztdourden08/tessera/primitives';
import { OptionalGroup } from './OptionalGroup';
import { PictureField } from './PictureField';
import { SPRITE_BOX } from './SpriteContent.constants';
import type { SpriteContentProps } from './SpriteContent.type';
import { useT } from '@drizztdourden08/brock-react';

const SpriteContent = (props: SpriteContentProps) => {
  const t = useT();
  const { spec, onChange, insideRepeat } = props;
  const box = spec.box ?? SPRITE_BOX;

  return (
    <Box className="hud-inspect__group">
      <PictureField
        required
        label={t('hud-editor:paint-body.label.file')}
        value={spec.file}
        onChange={(file) => onChange({ file: file ?? '' })}
        insideRepeat={insideRepeat}
      />
      <OptionalGroup
        title={t('hud-editor:sprite-box.title')}
        hint={t('hud-editor:sprite-box.hint')}
        isSet={spec.box !== undefined}
        onSet={(on) => onChange({ box: on ? SPRITE_BOX : undefined })}
      >
        <Box className="hud-inspect__row">
          <Field size="sm" label={t('hud-editor:sprite-box.width')}>
            <NumberInput size="sm" min={1} value={box.w} onChange={(w) => onChange({ box: { ...box, w } })} />
          </Field>
          <Field size="sm" label={t('hud-editor:sprite-box.height')}>
            <NumberInput size="sm" min={1} value={box.h} onChange={(h) => onChange({ box: { ...box, h } })} />
          </Field>
        </Box>
      </OptionalGroup>
    </Box>
  );
};

export { SpriteContent };
