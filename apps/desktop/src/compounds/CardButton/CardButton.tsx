/* @layer renderer-components @kind component */
import { Pressable, Text } from '@drizztdourden08/tessera/primitives';
import type { CardButtonProps } from './CardButton.type';
import './CardButton.css';

const CardButton = ({ name, picture, children, ...press }: CardButtonProps) => (
  <Pressable {...press} className="card-button">
    {picture}
    <Text as="span" className="card-button__name">{name}</Text>
    {children}
  </Pressable>
);

export { CardButton };
