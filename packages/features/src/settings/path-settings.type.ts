/* @layer shared-types @kind types */
type PathLook = 'pixels' | 'soft';

type PathColour = 'gold' | 'green' | 'blue' | 'violet' | 'hud';

type PathHidden = 'say' | 'hint' | 'show';

interface PathSettings {
  pathOnClick: boolean;
  pathLook: PathLook;
  pathColour: PathColour;
  pathStrength: number;
  pathMoves: boolean;
  pathHidden: PathHidden;
  pathScreens: boolean;
}

export type { PathColour, PathHidden, PathLook, PathSettings };
