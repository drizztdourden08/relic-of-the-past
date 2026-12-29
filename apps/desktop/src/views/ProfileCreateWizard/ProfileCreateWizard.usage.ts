/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The step by step wizard that creates a profile: its name, ROM, preset, language, MSU pack what to play, and the race rules of a race, then a review.',
  useWhen: ['When a player adds a profile from the profile manager.'],
  avoidWhen: [{ case: 'A single action button.', use: 'Button' }],
  rules: ['Pass the ready ROMs, the languages, the MSU packs and the create, cancel and created callbacks.', 'Pass copiedRace to start with the rules of a race that exists.'],
  a11y: ['Each step has its own heading and the wizard buttons are labelled.'],
  buildingBlock: true,
  example: `import type { ComponentProps } from 'react';\nimport { ProfileCreateWizard } from '@app/views/ProfileCreateWizard';\n\nconst Create = (props: ComponentProps<typeof ProfileCreateWizard>) => <ProfileCreateWizard {...props} />;\n`,
  propsHash: '9135c296a8ef0ed7',
} satisfies ComponentUsage;

export { usage };
