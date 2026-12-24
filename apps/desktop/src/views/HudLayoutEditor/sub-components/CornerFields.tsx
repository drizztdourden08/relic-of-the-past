/* @layer renderer-components @kind component */
import { Box, Field, Grid, SegmentedControl, Toggle } from '@drizztdourden08/tessera/primitives';
import { HUD_CORNERS } from '@rotp/hud';
import { useT, useText } from '@drizztdourden08/brock-react';
import { CORNER_NAMES } from '@app/hud-layout-editing/value-names';
import { CORNERS } from './AppearanceSection.constants';
import { ChoiceSlot } from './ChoiceSlot';
import type { HudCorner } from '@rotp/hud';
import type { CornerFieldsProps } from './CornerFields.type';

const CornerFields = (props: CornerFieldsProps) => {
  const t = useT();
  const text = useText();
  const { corner, onChange } = props;
  const each: readonly HudCorner[] | null = Array.isArray(corner) ? corner : null;
  const first: HudCorner = each?.[0] ?? (typeof corner === 'string' ? corner : 'round');
  const options = HUD_CORNERS.map((choice) => ({ value: choice.value, label: text(choice.label) }));
  const setAll = (next: HudCorner): void => onChange(next === 'round' ? undefined : next);
  const setAt = (at: number, next: HudCorner): void => {
    const [tl = first, tr = first, br = first, bl = first] = CORNERS.map((_name, i) => (i === at ? next : each?.[i]));
    onChange([tl, tr, br, bl]);
  };

  return (
    <ChoiceSlot
      label={t('hud-editor:corner.label')} value={each ? undefined : first}
      choices={each ? [] : options.map(({ value }) => value)} onChange={setAll}
    >
      <Field size="sm" label={t('hud-editor:corner.label')} hint={t('hud-editor:corner.hint')}>
        <Box className="hud-inspect__group">
          {each ? (
            <Grid columns={2} gap="2xs">
              {CORNERS.map((name, i) => (
                <Field key={name} size="sm" label={t(CORNER_NAMES[name])}>
                  <SegmentedControl
                    size="sm" aria-label={t(CORNER_NAMES[name])} value={each[i] ?? first} options={options}
                    onChange={(next) => setAt(i, next)}
                  />
                </Field>
              ))}
            </Grid>
          ) : (
            <SegmentedControl
              size="sm" aria-label={t('hud-editor:corner.label')} value={first} options={options} onChange={setAll}
            />
          )}
          <Toggle
            size="sm" label={t('hud-editor:corner.each')} checked={each !== null}
            onChange={(on) => onChange(on ? [first, first, first, first] : first)}
          />
        </Box>
      </Field>
    </ChoiceSlot>
  );
};

export { CornerFields };
