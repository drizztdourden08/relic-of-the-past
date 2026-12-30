/* @layer renderer-hud @kind component */
import { evenAdvance } from '@rotp/hud';
import { HudBox } from '../../../primitives/HudBox';
import { EVEN_LETTER } from '../HudText.constants';

const EvenLetters = ({ text }: { text: string }) => (
  <>
    {[...text].map((letter, at) => (
      <HudBox key={`${at}-${letter}`} as="span" style={{ ...EVEN_LETTER, width: `${evenAdvance(letter)}em` }}>{letter}</HudBox>
    ))}
  </>
);

export { EvenLetters };
