/* @layer shared-together @kind logic */
import { POSE_LIMIT } from './pose.constants';
import type { Pose } from './pose.type';

const gearFits = ({ sword, shield, outfit, gloves }: Pose['gear']): boolean =>
  sword <= POSE_LIMIT.sword && shield <= POSE_LIMIT.shield && outfit <= POSE_LIMIT.outfit && gloves <= POSE_LIMIT.gloves;

export { gearFits };
