/* @layer renderer-components @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { SaveSlot } from '../../../compounds/SaveSlot';
import { useSlotTrack } from '../behavior/useSlotTrack';
import { SHORTCUT_KEYS, SLOT_COUNT } from '../SaveStateOverlay.constants';
import '../SaveStateOverlay.css';
import { OverlayHints } from './OverlayHints';
import type { SavesPanelProps } from './SavesPanel.type';

const SavesPanel = ({ shown, pictures, onClose, onSave, onLoad }: SavesPanelProps) => {
  const { animating, busy, highlightedSlot, holdProgress, hints, times } = shown;
  const { trackRef, highlightedRef } = useSlotTrack({ visible: true, highlightedSlot });
  const panelClass = `save-overlay ${animating === 'in' ? 'save-overlay--enter' : ''} ${animating === 'out' ? 'save-overlay--exit' : ''}`;
  const showHints = highlightedSlot !== null && hints.length > 0;

  return (
    <Box className="save-overlay-backdrop" onClick={onClose}>
      <Box className={panelClass} onClick={(e) => e.stopPropagation()}>
        <Box ref={trackRef} className="save-overlay__track">
          {Array.from({ length: SLOT_COUNT }, (_, i) => {
            const timestamp = times[i] ?? 0;
            const isHighlighted = highlightedSlot === i;

            return (
              <Box
                key={i}
                className="save-overlay__slot-wrapper"
                ref={isHighlighted ? highlightedRef : undefined}
              >
                <SaveSlot
                  slot={i}
                  screenshotUrl={pictures[i] ?? null}
                  timestamp={timestamp}
                  isEmpty={timestamp === 0}
                  busy={busy === i}
                  shortcutKey={SHORTCUT_KEYS[i]}
                  highlighted={isHighlighted}
                  holdProgress={isHighlighted ? holdProgress : undefined}
                  onSave={onSave}
                  onLoad={onLoad}
                />
              </Box>
            );
          })}
        </Box>

        {showHints && <OverlayHints hints={hints} holdProgress={holdProgress} />}
      </Box>
    </Box>
  );
};

export { SavesPanel };
