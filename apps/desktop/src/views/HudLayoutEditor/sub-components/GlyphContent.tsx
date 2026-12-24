/* @layer renderer-components @kind component */
import { Box, Field, Select, Text } from '@drizztdourden08/tessera/primitives';
import { HUD_PRESSES } from '@rotp/hud';
import { GlyphControlField } from './GlyphControlField';
import { SlotValueField } from './SlotValueField';
import { GLYPH_MODES, NO_GLYPH } from './GlyphContent.constants';
import { glyphModeOf } from '@app/hud-layout-editing/glyph-art';
import type { GlyphContentProps } from './GlyphContent.type';
import { useT, useText } from '@drizztdourden08/brock-react';

const GlyphContent = (props: GlyphContentProps) => {
  const t = useT();
  const text = useText();
  const { spec, onChange, glyphPacks, scope, insideRepeat = false } = props;
  const mode = glyphModeOf(spec);
  const modes = GLYPH_MODES.filter(({ value }) => value !== 'entry' || insideRepeat || mode === 'entry');
  const setMode = (next: string): void => {
    const picked = GLYPH_MODES.find(({ value }) => value === next);
    if (picked) onChange({ ...NO_GLYPH, ...picked.start });
  };
  const setPress = (next: string): void => {
    const picked = HUD_PRESSES.find(({ value }) => value === next);
    if (picked) onChange({ press: picked.value });
  };

  return (
    <Box className="hud-inspect__group">
      <Field size="sm" label={t('hud-editor:glyph-content.label.shows')}>
        <Select
          size="sm"
          value={mode}
          options={modes.map(({ value, label }) => ({ value, label: text(label) }))}
          onChange={setMode}
        />
      </Field>
      {mode === 'position' && <GlyphControlField spec={spec} onChange={onChange} glyphPacks={glyphPacks} />}
      {mode === 'slot' && (
        <SlotValueField
          label={t('hud-editor:glyph-content.label.slot')}
          value={spec.slot ?? 1}
          onChange={(slot) => onChange({ slot })}
          glyphPacks={glyphPacks}
          scope={scope}
          insideRepeat={insideRepeat}
        />
      )}
      {mode === 'press' && (
        <Field size="sm" label={t('hud:schema.glyph.press')} hint={t('hud:schema.glyph.press.note')}>
          <Select
            size="sm"
            searchable
            value={spec.press ?? 'confirm'}
            options={HUD_PRESSES.map(({ value, label }) => ({ value, label: text(label) }))}
            onChange={setPress}
          />
        </Field>
      )}
      {mode === 'entry' && <Text className="hud-editor__hint">{t('hud-editor:glyph-content.entry-hint')}</Text>}
    </Box>
  );
};

export { GlyphContent };
