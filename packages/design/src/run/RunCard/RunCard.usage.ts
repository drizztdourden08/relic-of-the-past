/* @layer site-kit @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The info card of a run or of a seed: a heading, the clocks, a list of facts, the chips of the run and its code.',
  useWhen: ['To show a finished run or a randomizer seed as one block that can be copied as a picture or as text.'],
  avoidWhen: [{ case: 'Facts in groups that are only read.', use: 'FactsPanel' }],
  rules: [
    'Pass texts that are already formatted and translated; the part formats nothing.',
    'A card never holds a player, slot or profile name.',
    'The same content object feeds runCardText and cardPictureBlob, so the picture and the text say what the card says.',
  ],
  a11y: ['The card is an article named by its heading, and the facts are a description list.'],
  buildingBlock: true,
  example: `import { RunCard } from '@rotp/design';\nimport type { RunCardContent } from '@rotp/design';\n\nconst card: RunCardContent = {\n  heading: 'Finished run',\n  badge: 'PC port',\n  title: null,\n  clock: { large: '1:51:47.9', small: 'Game time 1:48:30.2' },\n  facts: [{ label: 'Sittings', value: '2' }],\n  chips: ['No states'],\n  codeLabel: 'Run code',\n  code: 'P4TN-0XWE-9R3C',\n};\n\nconst RunCardSample = () => <RunCard card={card} />;\n`,
  propsHash: '5622a22ae1f6296b',
} satisfies ComponentUsage;

export { usage };
