/* @layer renderer-components @kind component */
import { flexAlignRows } from '@app/hud-layout-editing/layout-sides';
import { useT } from '@drizztdourden08/brock-react';
import { AlignmentTiles } from './AlignmentTiles';
import { FlexEditor } from './FlexEditor';
import { FlowSettings } from './FlowSettings';
import { SubSection } from './SubSection';
import type { FlexBodyProps } from './LayoutBody.type';

const FlexBody = (props: FlexBodyProps) => {
  const t = useT();
  const { container, onPatch, onDrop } = props;

  return (
    <>
      <FlowSettings
        direction={container.direction}
        onDirection={(direction) => onPatch({ direction })}
        wrap={container.wrap === true}
        onWrap={(next) => onPatch({ wrap: next ? true : undefined })}
      />
      <SubSection title={t('hud-editor:layout-section.title.alignment')}>
        <AlignmentTiles direction={container.direction} rows={flexAlignRows(container, onPatch)} />
      </SubSection>
      <SubSection title={t('hud-editor:layout.manipulation.flex')}>
        <FlexEditor container={container} onDrop={onDrop} />
      </SubSection>
    </>
  );
};

export { FlexBody };
