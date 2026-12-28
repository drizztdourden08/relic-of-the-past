/* @layer renderer-widgets @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { PadPartIcon } from '@app/compounds/PadDrawing';
import type { PadPart } from '@app/input/pad-art';
import { isPartHeld } from '../behavior/is-part-held';
import { usePadView } from '../behavior/usePadView';
import { SHORT_WORD } from '../ControlsWidget.constants';
import type { CompactPadProps } from '../ControlsWidget.type';
import { BLANK_GLYPH } from './CompactPad.constants';
import { CompactTile } from './CompactTile';

const CompactPad = ({ pad, reading, shown }: CompactPadProps) => {
  const { parts, state, extras } = usePadView(pad, reading);
  const isWord = ({ kind, glyph }: PadPart): boolean => kind === 'button' && (pad.look === 'generic' || glyph === BLANK_GLYPH);

  return (
    <>
      {parts.map((part) => (
        <CompactTile
          key={part.anchor}
          name={part.label}
          held={isPartHeld(part, state)}
          shown={shown}
          wide={isWord(part) && part.label.length > SHORT_WORD}
        >
          {isWord(part)
            ? <Text as="span" className="compact-input__word">{part.label}</Text>
            : <PadPartIcon part={part} look={pad.look} state={state[part.anchor]} className="compact-input__art" />}
        </CompactTile>
      ))}
      {extras.map(({ id, label, pressed }) => (
        <CompactTile key={id} name={label} held={pressed} shown={shown} wide={label.length > SHORT_WORD}>
          <Text as="span" className="compact-input__word">{label}</Text>
        </CompactTile>
      ))}
    </>
  );
};

export { CompactPad };
