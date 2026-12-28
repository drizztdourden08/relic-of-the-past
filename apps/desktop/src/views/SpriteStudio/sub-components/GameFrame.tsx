/* @layer renderer-components @kind component */
import { Canvas } from '@drizztdourden08/tessera/primitives';
import { usePixelSurface } from '@app/hooks/usePixelSurface';
import type { GameFrameProps } from './GameFrame.type';

const GameFrame = ({ image, label }: GameFrameProps) => {
  const surface = usePixelSurface(image);

  return <Canvas ref={surface} className="sprite-studio__game-frame" role="img" aria-label={label} />;
};

export { GameFrame };
