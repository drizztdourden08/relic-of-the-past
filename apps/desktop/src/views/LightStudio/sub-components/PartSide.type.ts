/* @layer renderer-components @kind types */
import type { ShadowPart } from '@rotp/game-core';

interface PartSideProps {
  part: ShadowPart;
  onFront: (front: number) => void;
}

export type { PartSideProps };
