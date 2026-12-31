/* @layer shared-hub @kind logic */
import { EMAIL_LIKE } from './names.constants';

const holdsEmail = (name: string): boolean => EMAIL_LIKE.test(name);

export { holdsEmail };
