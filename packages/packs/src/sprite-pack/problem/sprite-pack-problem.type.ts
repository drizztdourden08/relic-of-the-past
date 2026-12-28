/* @layer shared-storage @kind types */
type SpritePackProblem =
  | 'too-large'
  | 'not-a-pack'
  | 'damaged'
  | 'newer'
  | 'bad-manifest'
  | 'bad-file'
  | 'bad-picture'
  | 'unsafe'
  | 'missing';

export type { SpritePackProblem };
