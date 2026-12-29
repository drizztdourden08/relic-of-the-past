/* @layer shared-hud @kind constants */
import type { HudElement } from '../../types';
import type { HudFieldTable } from '../schema.type';

const NODE_TABLE: HudFieldTable<Omit<HudElement, 'kind' | 'element' | 'fit'>> = {
  id: { type: 'custom', group: 'identity', required: true, label: { key: 'hud-editor:identity-section.label.id' } },
  size: { type: 'custom', group: 'size', label: { key: 'hud-editor:paint-body.label.size' } },
  min: { type: 'custom', group: 'size', label: { key: 'hud-editor:min-max-field.label.limits' } },
  max: { type: 'custom', group: 'size', label: { key: 'hud-editor:min-max-field.label.limits' } },
  margin: { type: 'custom', group: 'size', label: { key: 'hud-editor:box-model-field.text.margin' } },
  padding: { type: 'custom', group: 'size', label: { key: 'hud-editor:box-model-field.text.padding' } },
  scale: { type: 'custom', group: 'size', min: 0, label: { key: 'hud-editor:size-box-section.label.scale' } },
  opacity: { type: 'custom', group: 'look', min: 0, max: 1, label: { key: 'hud-editor:appearance-section.label.opacity' } },
  visible: { type: 'custom', group: 'look', label: { key: 'hud-editor:appearance-section.label.visible' } },
  dimWhenEmpty: { type: 'custom', group: 'look', label: { key: 'hud-editor:appearance-section.label.dim-when-empty' } },
  place: { type: 'custom', group: 'placement', label: { key: 'hud-editor:inspector.section.placement' } },
  order: { type: 'custom', group: 'placement', label: { key: 'hud-editor:inspector.section.placement' } },
  alignSelf: { type: 'custom', group: 'placement', label: { key: 'hud-editor:placement.align-down' } },
  justifySelf: { type: 'custom', group: 'placement', label: { key: 'hud-editor:placement-section.label.align-across' } },
  style: { type: 'custom', group: 'look', label: { key: 'hud-editor:inspector.section.appearance' } },
  animation: { type: 'custom', group: 'motion', label: { key: 'hud-editor:motion-section.title.animations' } },
  transition: { type: 'custom', group: 'motion', label: { key: 'hud-editor:motion-section.title.transitions' } },
  focus: {
    type: 'object', of: 'focus', group: 'cursor', label: { key: 'hud:schema.node.focus' },
    note: { key: 'hud:schema.node.focus.note' },
  },
  follows: {
    type: 'choice', group: 'cursor', label: { key: 'hud:schema.node.follows' }, note: { key: 'hud:schema.node.follows.note' },
    choices: [{ value: 'cursor', label: { key: 'hud:schema.follows.cursor' } }],
  },
  states: {
    type: 'objects', of: 'state', group: 'look', label: { key: 'hud:schema.node.states' },
    note: { key: 'hud:schema.node.states.note' },
  },
};

export { NODE_TABLE };
