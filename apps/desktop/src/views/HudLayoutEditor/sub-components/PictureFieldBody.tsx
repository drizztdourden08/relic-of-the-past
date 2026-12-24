/* @layer renderer-components @kind component */
import { Box, Button, Field, SegmentedControl, Select } from '@drizztdourden08/tessera/primitives';
import { useT, useText } from '@drizztdourden08/brock-react';
import { textsForPlace, useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import { FilePictureField } from './FilePictureField';
import { PICTURE_TEXT } from './PictureField.constants';
import type { PictureFieldProps } from './PictureField.type';

const PictureFieldBody = (props: PictureFieldProps) => {
  const t = useT();
  const text = useText();
  const { label, hint, value, onChange, required = false, insideRepeat = false } = props;
  const { place } = useLayoutRefs();
  const live = textsForPlace(place, insideRepeat).filter(({ name }) => PICTURE_TEXT.test(name));
  const bound = typeof value === 'object' ? value.name : null;
  const first = live[0]?.name ?? '';

  return (
    <Field size="sm" label={label} hint={hint}>
      <Box className="hud-inspect__group">
        {(live.length > 0 || bound !== null) && (
          <SegmentedControl
            size="sm"
            aria-label={t('hud-editor:picture.kind', { label })}
            value={bound === null ? 'file' : 'live'}
            options={[
              { value: 'file', label: t('hud-editor:picture.fixed') },
              { value: 'live', label: t('hud-editor:picture.live') },
            ]}
            onChange={(kind) => onChange(kind === 'live' ? { from: 'data', name: first } : '')}
          />
        )}
        {bound === null ? (
          <FilePictureField file={typeof value === 'string' ? value : ''} onPick={onChange} />
        ) : (
          <Select
            size="sm"
            aria-label={label}
            value={bound}
            options={live.map(({ name, note }) => ({ value: name, label: `{${name}}`, description: text(note) }))}
            onChange={(name) => onChange({ from: 'data', name })}
          />
        )}
        {!required && value !== undefined && (
          <Button size="sm" variant="ghost" onClick={() => onChange(undefined)}>{t('hud-editor:field.clear')}</Button>
        )}
      </Box>
    </Field>
  );
};

export { PictureFieldBody };
