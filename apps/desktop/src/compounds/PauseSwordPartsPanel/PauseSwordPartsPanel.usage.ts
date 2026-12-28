/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The four sword parts of the extra dungeon, in place of the pendants or crystals box of the original pause menu.',
  useWhen: ['Inside PauseMenuView, while the player is in the extra dungeon.'],
  avoidWhen: [{ case: 'The pendants or the crystals.', use: 'PauseProgressPanel' }],
  rules: ['Pass parts as four bits, in the order green, red, blue, purple.', 'Pass the heading in the interface language.'],
  a11y: ['It draws game art over the game picture.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';
import { PauseSwordPartsPanel } from '@app/compounds/PauseSwordPartsPanel';

const Mounted = (props: ComponentProps<typeof PauseSwordPartsPanel>) => <PauseSwordPartsPanel {...props} />;
`,
  propsHash: '6cb5fcfcec718b4e',
} satisfies ComponentUsage;

export { usage };
