/* @layer renderer-components @kind component */
import { gridAlignRows } from '@app/hud-layout-editing/layout-sides';
import { useT } from '@drizztdourden08/brock-react';
import { AlignmentTiles } from './AlignmentTiles';
import { GridEditor } from './GridEditor';
import { SubSection } from './SubSection';
import type { GridBodyProps } from './LayoutBody.type';

const GridBody = (props: GridBodyProps) => {
  const t = useT();
  const { container, onPatch } = props;

  return (
    <>
      <SubSection title={t('hud-editor:layout-section.title.alignment')}>
        <AlignmentTiles direction="row" rows={gridAlignRows(container, onPatch)} />
      </SubSection>
      <SubSection title={t('hud-editor:layout.manipulation.grid')}>
        <GridEditor container={container} onPatchContainer={onPatch} />
      </SubSection>
    </>
  );
};

export { GridBody };
