/* @layer renderer-components @kind component */
import { useRef, useState } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { glyphArtUrl } from '@app/hud-layout-editing/glyph-art';
import { GlyphPickerGrid } from './GlyphPickerGrid';
import { ReferenceField } from './ReferenceField';
import type { GlyphContentProps } from './GlyphContent.type';

const GlyphControlField = (props: Pick<GlyphContentProps, 'spec' | 'onChange' | 'glyphPacks'>) => {
  const t = useT();
  const { spec, onChange, glyphPacks } = props;
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);

  return (
    <ReferenceField
      label={t('hud-editor:glyph-content.label.control')}
      src={glyphArtUrl(glyphPacks, spec.pack, spec.position ?? '')}
      name={spec.position ?? t('hud-editor:glyph-content.none')}
      kind={spec.pack}
      onOpen={() => setOpen(true)}
      anchorRef={anchorRef}
      aria-label={t('hud-editor:glyph-content.aria', { position: spec.position ?? t('hud-editor:glyph-content.none-short') })}
    >
      <GlyphPickerGrid
        open={open}
        anchorRef={anchorRef}
        packs={glyphPacks}
        onClose={() => setOpen(false)}
        onPick={({ position, pack }) => onChange({ position, pack })}
      />
    </ReferenceField>
  );
};

export { GlyphControlField };
