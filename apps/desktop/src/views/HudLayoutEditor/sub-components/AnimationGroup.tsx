/* @layer renderer-components @kind component */
import { Field, Icon, Select, Text, Toggle } from '@drizztdourden08/tessera/primitives';
import { PROPERTY_NAMES, namedOptions } from '@app/hud-layout-editing/value-names';
import { AnimationTiming } from './AnimationTiming';
import { ExpressionInput } from './ExpressionInput';
import { KeyframeTrack } from './KeyframeTrack';
import { SubsectionGroup } from './SubsectionGroup';
import type { HudAnimatableProperty } from '@rotp/hud';
import { LOOPS, PROPERTIES, REFLOW } from './AnimationSection.constants';
import type { AnimationGroupProps } from './AnimationGroup.type';
import { useT, useText } from '@drizztdourden08/brock-react';

const AnimationGroup = (props: AnimationGroupProps) => {
  const t = useT();
  const text = useText();
  const { animation, duration, head, open, onToggle, onRemove, onChange, scope, insideRepeat, warnings } = props;
  const loopLabel = LOOPS.find((loop) => loop.value === animation.loop)?.label;
  const reflow = warnings.find((w) => w.property === animation.property);
  const property = t(PROPERTY_NAMES[animation.property]);
  const gated = animation.when !== undefined ? ` · ${t('hud-editor:animation-group.gated')}` : '';

  return (
    <SubsectionGroup
      title={property}
      summary={`${duration}ms · ${loopLabel ? text(loopLabel) : animation.loop}${gated}`}
      open={open}
      onToggle={onToggle}
      action={{ label: t('hud-editor:animation-group.remove', { property }), icon: '✕', onClick: onRemove }}
    >
      <Field size="sm" label={t('hud-editor:animation-group.label.property')}>
        <Select
          size="sm"
          value={animation.property}
          options={namedOptions(PROPERTIES, PROPERTY_NAMES, t)}
          onChange={(next) => onChange({ property: next as HudAnimatableProperty })}
        />
      </Field>
      {(reflow !== undefined || REFLOW.has(animation.property)) && (
        <Text className="hud-inspect__warning">
          <Icon name="triangle-alert" size={14} aria-hidden /> {t('hud-editor:animation-group.reflow')}
        </Text>
      )}

      <KeyframeTrack
        keyframes={animation.keyframes}
        onChange={(keyframes) => onChange({ keyframes })}
        scope={scope}
        insideRepeat={insideRepeat}
        easing={animation.easing}
        endLabel={`${duration}ms`}
        head={head}
      />

      <AnimationTiming animation={animation} onChange={onChange} scope={scope} insideRepeat={insideRepeat} />

      <Toggle
        size="sm" checked={animation.when !== undefined} label={t('hud-editor:animation-group.label.only-when')}
        onChange={(on) => onChange({ when: on ? '1' : undefined })}
      />
      {animation.when !== undefined && (
        <ExpressionInput
          value={animation.when} onChange={(when) => onChange({ when })} scope={scope} insideRepeat={insideRepeat}
          aria-label={t('hud-editor:animation-group.aria.animation-gate')}
        />
      )}
    </SubsectionGroup>
  );
};

export { AnimationGroup };
