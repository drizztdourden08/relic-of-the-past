/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { Box, Button, ColorSwatch, Field, Icon, Select, Stack, Text, TextInput } from '@drizztdourden08/tessera/primitives';
import { SPRITE_COLOR_RE } from '@rotp/hub-contracts';
import { StudioSection } from '@app/studio';
import type { EditorPartProps } from '../behavior/editor-screen.type';

const ColorSection = ({ editor }: EditorPartProps) => {
  const t = useT();
  const { target, tools, palette } = editor;
  const { row, span, paletteId } = palette;
  const hex = row[tools.color] ?? '';
  const inSpan = (index: number): boolean => index >= span.first && index < span.first + span.count;
  const label = (index: number): string => t(index === 0 ? 'views-sprite-studio:colors.clear' : 'views-sprite-studio:colors.number', { number: index });

  const applyHex = (value: string) => {
    const next = value.trim().toLowerCase();
    if (SPRITE_COLOR_RE.test(next)) palette.setHex(tools.color, next);
  };

  return (
    <StudioSection title={t('views-sprite-studio:colors.title')}>
      <Stack gap="md">
        {target.palettes.length > 1 && (
          <Select
            size="sm"
            aria-label={t('views-sprite-studio:colors.palette')}
            value={paletteId}
            options={target.palettes.map((entry, index) => ({ value: entry.id, label: t('views-sprite-studio:colors.paletteName', { number: index + 1 }) }))}
            onChange={palette.setPaletteId}
          />
        )}
        <Box className="sprite-studio__swatches">
          {row.map((color, index) => (
            <ColorSwatch
              key={label(index)}
              size="sm"
              color={color}
              aria-label={label(index)}
              transparent={index === 0}
              unused={index > 0 && !inSpan(index)}
              selected={tools.color === index}
              disabled={index > 0 && !inSpan(index)}
              onClick={() => tools.setColor(index)}
            />
          ))}
        </Box>
        <Field size="sm" label={label(tools.color)} hint={t('views-sprite-studio:colors.hexHint')}>
          <TextInput
            key={`${paletteId}-${tools.color}-${hex}`}
            size="sm"
            mono
            defaultValue={tools.color === 0 ? '' : hex}
            disabled={!inSpan(tools.color)}
            onEnter={applyHex}
            onBlur={(event) => applyHex(event.currentTarget.value)}
          />
        </Field>
        <Text variant="caption" tone="muted">{t('views-sprite-studio:colors.limit', { count: span.count })}</Text>
        <Button size="sm" variant="secondary" fullWidth icon={<Icon name="pipette" />} onClick={() => void palette.takeFromPicture()}>
          {t('views-sprite-studio:colors.take')}
        </Button>
      </Stack>
    </StudioSection>
  );
};

export { ColorSection };
