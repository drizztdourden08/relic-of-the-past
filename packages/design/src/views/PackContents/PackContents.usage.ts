/* @layer renderer-components @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'A look inside a pack file by kind: the tracks of a music pack, the sprite sheet of a character pack, the entries of a language pack, the names of a names pack or the screens of a HUD pack.',
  useWhen: ['A review or detail page that lets a person inspect a pack before it is installed.'],
  avoidWhen: [{ case: 'The facts of a pack, such as its size and author.', use: 'StatRow' }],
  rules: [
    'Pass the kind of the item and a pack source that can read byte ranges of the file.',
    'Pass every text it shows in words. A site that is only in English passes ENGLISH_PACK_WORDS.',
    'A sprite pack has no look inside yet: nothing is drawn for that kind.',
    'It reads the pack itself and shows an error line when the file cannot be read.',
  ],
  a11y: ['Each kind draws its own labelled controls; errors are announced as status text.'],
  buildingBlock: true,
  example: `import { ENGLISH_PACK_WORDS, PackContents } from '@rotp/design/packs';\nimport type { PackSource } from '@rotp/design/packs';\n\nconst Inside = ({ source }: { source: PackSource }) => <PackContents kind="music" source={source} words={ENGLISH_PACK_WORDS} />;\n`,
  propsHash: 'f01c85862e7b42b7',
} satisfies ComponentUsage;

export { usage };
