/* @layer renderer-components @kind component */
import { Box, Field, Select } from '@drizztdourden08/tessera/primitives';
import { CellPicker } from './CellPicker';
import { DisabledReason } from './DisabledReason';
import { OffsetField } from './OffsetField';
import type { HudAlignSelf, HudContainer } from '@rotp/hud';
import { ALIGN_SELF_NAMES, namedOptions } from '@app/hud-layout-editing/value-names';
import { ALIGN_SELF, FLEX_STANDIN } from './PlacementSection.constants';
import type { PlacementSectionProps } from './PlacementSection.type';
import { useT } from '@drizztdourden08/brock-react';
import type { Translate } from '@app/hud-layout-editing/translate.type';

const engineOf = (parent: HudContainer, t: Translate): string => {
  if (parent.layout === 'grid') return t('hud-editor:placement.engine.grid');
  if (parent.layout === 'ring') return t('hud-editor:placement.engine.ring');
  return t('hud-editor:placement.engine.flex', { direction: parent.direction });
};

const reasonOf = (parent: HudContainer | null, t: Translate): string =>
  (parent
    ? t('hud-editor:placement.reason.parent', { engine: engineOf(parent, t) })
    : t('hud-editor:placement.reason.screen'));

const PlacementSection = (props: PlacementSectionProps) => {
  const t = useT();
  const { node, parent, onSelectNode, onPatch } = props;
  const isGrid = parent?.layout === 'grid';
  const openParent = parent && onSelectNode ? () => onSelectNode(parent.id) : undefined;
  const alignOptions = namedOptions(ALIGN_SELF, ALIGN_SELF_NAMES, t);

  return (
    <Box className="hud-inspect__group">
      <OffsetField
        value={node.margin}
        onChange={(margin) => onPatch({ margin })}
        from={t('hud-editor:placement-section.from.where-the-parent-puts-it')}
      />

      <DisabledReason
        active={!isGrid}
        reason={reasonOf(parent, t)}
        actionLabel={openParent ? t('hud-editor:placement.open-parent') : undefined}
        onAction={openParent}
      >
        <CellPicker
          container={isGrid ? (parent) : FLEX_STANDIN}
          childId={node.id}
          place={node.place}
          onChange={(place) => onPatch({ place })}
        />
      </DisabledReason>

      <Box className="hud-inspect__row">
        <Field
          size="sm"
          label={isGrid ? t('hud-editor:placement.align-down') : t('hud-editor:placement.align-self')}
          className="hud-inspect__extent"
        >
          <Select
            size="sm"
            value={node.alignSelf ?? ''}
            placeholder={t('hud-editor:placement-section.placeholder.parent-default')}
            options={alignOptions}
            onChange={(v) => onPatch({ alignSelf: (v || undefined) as HudAlignSelf | undefined })}
          />
        </Field>
        {isGrid && (
          <Field size="sm" label={t('hud-editor:placement-section.label.align-across')} className="hud-inspect__extent">
            <Select
              size="sm"
              value={node.justifySelf ?? ''}
              placeholder={t('hud-editor:placement-section.placeholder.follows-down')}
              options={alignOptions}
              onChange={(v) => onPatch({ justifySelf: (v || undefined) as HudAlignSelf | undefined })}
            />
          </Field>
        )}
      </Box>
    </Box>
  );
};

export { PlacementSection };
