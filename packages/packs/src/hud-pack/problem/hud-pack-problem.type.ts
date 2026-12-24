/* @layer shared-storage @kind types */
type HudPackProblem =
  | 'too-large' | 'not-a-pack' | 'damaged' | 'newer' | 'bad-manifest' | 'bad-file' | 'bad-picture' | 'unsafe'
  | 'bad-layout' | 'missing';

export type { HudPackProblem };
