/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The keyboard as a drawing that fits its box: only the keys in use, or a whole block, with the held keys lit.',
  useWhen: ['A widget or a HUD menu shows the keyboard of the player.'],
  avoidWhen: [{ case: 'One shortcut in a hint.', use: 'Shortcut' }],
  rules: [
    'Pass keyboard event codes in used and pressed.',
    'Leave block out for the keys in use; pass full or tenkeyless for a whole keyboard.',
  ],
  a11y: ['It is a figure named by label.'],
  tree: { path: ['data', 'controller or keyboard input', 'a keyboard with keys marked'], rule: 'The keyboard of the player, scaled to its box.' },
  example: `import { KeyboardDrawing } from '@app/compounds/KeyboardDrawing';

const Mounted = () => <KeyboardDrawing used={['KeyA', 'KeyS']} pressed={['KeyA']} label="Keyboard" />;
`,
  propsHash: 'd4ac747e66418e1c',
} satisfies ComponentUsage;

export { usage };
