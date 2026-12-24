/* @layer renderer-components @kind logic */
import { HUD_INPUT_KINDS } from '@rotp/hud';
import type { HudField, HudPartInput } from '@rotp/hud';

const partField = (name: string, input: HudPartInput): HudField => {
  const entry = HUD_INPUT_KINDS.find(({ kind }) => kind === input.kind);
  return {
    name,
    type: entry?.type ?? 'custom',
    group: 'content',
    label: entry?.label ?? { key: 'hud:schema.part-use.with' },
    choices: entry?.choices,
    required: true,
  };
};

export { partField };
