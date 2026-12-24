/* @layer renderer-components @kind component */
import { Box, Button, Field } from '@drizztdourden08/tessera/primitives';
import { useT } from '@drizztdourden08/brock-react';
import { textsForPlace, useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import { FilePictureField } from './FilePictureField';
import { LivePictureField } from './LivePictureField';
import { PICTURE_TEXT } from './PictureField.constants';
import { PictureKindSwitch } from './PictureKindSwitch';
import type { PictureFieldProps } from './PictureField.type';

const PictureFieldBody = (props: PictureFieldProps) => {
  const t = useT();
  const { label, hint, value, onChange, required = false, insideRepeat = false } = props;
  const { place } = useLayoutRefs();
  const live = textsForPlace(place, insideRepeat).filter(({ name }) => PICTURE_TEXT.test(name));
  const bound = typeof value === 'object' ? value.name : null;

  return (
    <Field size="sm" label={label} hint={hint}>
      <Box className="hud-inspect__group">
        <PictureKindSwitch label={label} bound={bound} live={live} onChange={onChange} />
        {bound === null ? (
          <FilePictureField file={typeof value === 'string' ? value : ''} onPick={onChange} />
        ) : (
          <LivePictureField label={label} bound={bound} live={live} onChange={onChange} />
        )}
        {!required && value !== undefined && (
          <Button size="sm" variant="ghost" onClick={() => onChange(undefined)}>{t('hud-editor:field.clear')}</Button>
        )}
      </Box>
    </Field>
  );
};

export { PictureFieldBody };
