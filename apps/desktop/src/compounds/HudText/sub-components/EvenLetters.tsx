/* @layer renderer-hud @kind component */
import { HudBox } from '../../../primitives/HudBox';
import { EVEN_LETTER } from '../HudText.constants';

const EvenLetters = ({ text }: { text: string }) => (
  <>
    {[...text].map((letter, at) => <HudBox key={`${at}-${letter}`} as="span" style={EVEN_LETTER}>{letter}</HudBox>)}
  </>
);

export { EvenLetters };
