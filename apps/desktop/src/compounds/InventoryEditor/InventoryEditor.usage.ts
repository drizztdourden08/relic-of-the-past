/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The pause menu drawn as an editor: the item grid, the equipment, the pendants or crystals and the abilities, each cell a button.',
  useWhen: ['The cheat console, fed by the running game.', 'The Save Studio, fed by the draft of a save file.'],
  avoidWhen: [{ case: 'Showing the inventory without editing it.', use: 'PauseMenuView' }],
  rules: [
    'Pass the whole state as view; the editor reads no store and calls no game function.',
    'A click on a cell the player lacks sends a give through write; a click on an owned cell calls onOpen with via click.',
    'A right click calls onOpen with via list; the caller draws the list.',
    'Pass marked to outline the slots that hold a value the caller flags.',
  ],
  a11y: ['Each cell is a button named after the item it holds.', 'Without a hint the cells carry a native title.'],
  example: `import { InventoryEditor } from '@app/compounds/InventoryEditor';
import type { InventoryEditorProps } from '@app/compounds/InventoryEditor';

const Mounted = (props: InventoryEditorProps) => <InventoryEditor {...props} />;
`,
  propsHash: '0000000000000000',
} satisfies ComponentUsage;

export { usage };
