/* @layer renderer-components @kind component */
import { ColorField } from './ColorField';
import { BASE_COLORS, SHAPE_COLOR_LABELS } from './ShapeContent.constants';
import type { ShapeColorKey, ShapeContentProps } from './ShapeContent.type';
import { useT } from '@drizztdourden08/brock-react';

const ShapeColorFields = (props: Pick<ShapeContentProps, 'spec' | 'onChange'>) => {
  const t = useT();
  const { spec, onChange } = props;
  const colors = { ...BASE_COLORS[spec.shape], ...spec.colors };

  return (
    <>
      {(Object.keys(SHAPE_COLOR_LABELS) as ShapeColorKey[]).map((key) => (
        <ColorField
          key={key}
          label={t(SHAPE_COLOR_LABELS[key])}
          value={colors[key]}
          onChange={(next) => onChange({ colors: { ...colors, [key]: next } })}
        />
      ))}
    </>
  );
};

export { ShapeColorFields };
