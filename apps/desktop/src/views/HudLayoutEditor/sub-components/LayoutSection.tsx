/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { HUD_CONTAINER_FIELDS, engineSwitchPatch } from '@rotp/hud';
import { useHudEditorViewStore } from '@app/stores/hud-editor-view-store';
import { gapCellsOf } from '@app/hud-layout-editing/layout-sides';
import { FlexBody } from './FlexBody';
import { GridBody } from './GridBody';
import { LayoutSettings } from './LayoutSettings';
import { DEFAULT_GUIDE } from './LayoutSettings.constants';
import { SchemaFields } from './SchemaFields';
import type { LayoutEngine } from './EngineToggle.type';
import type { LayoutSectionProps } from './LayoutSection.type';

const LayoutSection = (props: LayoutSectionProps) => {
  const { node, onPatch, onDrop, scope, insideRepeat } = props;
  const overlayOn = useHudEditorViewStore((s) => s.gridOverlayEnabled);
  const toggleOverlay = useHudEditorViewStore((s) => s.toggleGridOverlay);
  const engine: LayoutEngine = node.layout ?? 'flex';

  const setEngine = (next: LayoutEngine): void => {
    const patch = engineSwitchPatch(node, next);
    if (patch) onPatch(patch);
  };

  return (
    <Box className="hud-inspect__group hud-layout-sections">
      <LayoutSettings
        engine={engine}
        onSetEngine={setEngine}
        overlay={{
          guide: node.guide?.color ?? DEFAULT_GUIDE,
          onGuide: (color) => onPatch({ guide: { show: node.guide?.show ?? true, color } }),
          overlayOn,
          onToggleOverlay: toggleOverlay,
        }}
        gap={gapCellsOf(node)}
        onGap={(axis, next) => onPatch({ gap: { ...node.gap, [axis]: next } })}
        scope={scope}
        insideRepeat={insideRepeat}
      />

      {node.layout === 'grid' && <GridBody container={node} onPatch={onPatch} />}
      {'direction' in node && <FlexBody container={node} onPatch={onPatch} onDrop={onDrop} />}

      <SchemaFields
        fields={HUD_CONTAINER_FIELDS[engine].filter((field) => field.type !== 'custom')}
        value={node}
        onPatch={(patch) => onPatch({ ...node, ...patch })}
        scope={scope}
        insideRepeat={insideRepeat}
      />
    </Box>
  );
};

export { LayoutSection };
