/* @layer renderer-components @kind component */
import { useState } from 'react';
import { Box, Field, Icon, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { NumberCell } from './NumberCell';
import { compactEdges } from '@app/hud-layout-editing/offset';
import { SIDE_NAMES } from '@app/hud-layout-editing/value-names';
import { OFFSET_SIDES, SIDES } from './BoxModelField.constants';
import type { Edges } from '@rotp/hud';
import type { BoxModelFieldProps, Side } from './BoxModelField.type';
import { useT } from '@drizztdourden08/brock-react';

const edgeWith = (edges: Edges | undefined, side: Side, next: number | undefined): Edges | undefined => {
  const merged: Edges = { ...edges };
  if (next === undefined) delete merged[side]; else merged[side] = next;
  return compactEdges(merged);
};

const BoxModelField = (props: BoxModelFieldProps) => {
  const t = useT();
  const { margin, padding, onMargin, onPadding, centre, marginLocked = false } = props;
  const [linked, setLinked] = useState(false);

  const setPad = (side: Side, next: number | undefined): void => {
    if (!linked) { onPadding(edgeWith(padding, side, next)); return; }
    onPadding(next === undefined ? undefined : { top: next, right: next, bottom: next, left: next });
  };

  const marginNote = marginLocked
    ? t('hud-editor:box-model-field.note.screen')
    : t('hud-editor:box-model-field.note.offset');

  return (
    <Field size="sm" label={t('hud-editor:box-model-field.label.box')} hint={marginNote} className="hud-box-model">
      <Box className="hud-box-model__ring hud-box-model__ring--margin">
        <Text className="hud-box-model__tag">{t('hud-editor:box-model-field.text.margin')}</Text>
        {SIDES.map((side) => (
          <NumberCell
            key={side}
            className={`hud-box-model__edge hud-box-model__edge--${side}`}
            label={t('hud-editor:box-model-field.cell.margin', { side: t(SIDE_NAMES[side]) })}
            value={margin?.[side]}
            readOnly={marginLocked}
            title={marginLocked || OFFSET_SIDES.includes(side) ? marginNote : undefined}
            onChange={(next) => onMargin(edgeWith(margin, side, next))}
          />
        ))}

        <Box className="hud-box-model__ring hud-box-model__ring--padding">
          <Text className="hud-box-model__tag">{t('hud-editor:box-model-field.text.padding')}</Text>
          {SIDES.map((side) => (
            <NumberCell
              key={side}
              className={`hud-box-model__edge hud-box-model__edge--${side}`}
              label={t('hud-editor:box-model-field.cell.padding', { side: t(SIDE_NAMES[side]) })}
              value={padding?.[side]}
              onChange={(next) => setPad(side, next)}
            />
          ))}
          <Text className="hud-box-model__centre">{centre}</Text>
        </Box>

        <Pressable
          className={`hud-box-model__link${linked ? ' is-on' : ''}`}
          aria-pressed={linked}
          aria-label={t('hud-editor:box-model-field.aria.link-the-four-padding-edges')}
          title={t('hud-editor:box-model-field.title.type-one-number-into-any')}
          onClick={() => setLinked((was) => !was)}
        >
          <Icon name="link" size={12} aria-hidden />
        </Pressable>
      </Box>
    </Field>
  );
};

export { BoxModelField };
