/* @layer renderer-components @kind component */
import { useT } from '@drizztdourden08/brock-react';
import { MENU_PLACES, useLayoutRefs } from '@app/hud-layout-editing/layout-refs';
import { HintedFields } from './HintedFields';
import { CURSOR_FIELDS, LOOKS_FIELDS } from './InteractionSections.constants';
import { SectionAccordion } from './SectionAccordion';
import type { InspectorSectionsProps } from './InspectorSections.type';

const InteractionSections = (props: InspectorSectionsProps) => {
  const t = useT();
  const { node, context, isOpen, onToggle, inspector } = props;
  const { place } = useLayoutRefs();
  const inMenu = MENU_PLACES.has(place) || node.focus !== undefined;
  const form = { node, onPatch: inspector.onPatch, scope: inspector.scope, insideRepeat: context.insideRepeat };

  return (
    <>
      {inMenu && (
        <SectionAccordion title={t('hud-editor:inspector.section.focus')} open={isOpen('focus')} onToggle={() => onToggle('focus')}>
          <HintedFields {...form} names={CURSOR_FIELDS} hint={t('hud-editor:cursor-section.hint')} />
        </SectionAccordion>
      )}
      <SectionAccordion
        title={t('hud-editor:inspector.section.states')}
        open={isOpen('states')}
        onToggle={() => onToggle('states')}
        boundCount={context.counts.states}
      >
        <HintedFields {...form} names={LOOKS_FIELDS} hint={t('hud-editor:looks-section.hint')} />
      </SectionAccordion>
    </>
  );
};

export { InteractionSections };
