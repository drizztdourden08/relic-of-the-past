/* @layer renderer-components @kind component */
import { useModPieces } from './behavior/useModPieces';
import { ModHudPicture } from './sub-components/ModHudPicture';

const ModHud = () => {
  const { pieces, values } = useModPieces();
  return pieces.length === 0 ? null : <ModHudPicture pieces={pieces} values={values} />;
};

export { ModHud };
