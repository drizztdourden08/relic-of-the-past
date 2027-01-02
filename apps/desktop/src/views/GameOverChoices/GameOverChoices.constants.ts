/* @layer renderer-hud @kind constants */
const DEATH_CHOICES = ['death.save-continue', 'schema.action.save-quit', 'death.continue'] as const;

const DEATH_STAGES = { first: 7, asks: 9 } as const;

const DEATH_COLORS = {
  '--death-accent': ['accent', 'cream', 'focus'],
  '--death-panel': ['ink-deep', 'well-low', 'card'],
  '--death-rim': ['card-rim', 'line'],
  '--death-picked': ['accent-back', 'cream', 'panel'],
  '--death-on-paper': ['ink'],
  '--death-text': ['cream', 'text', 'ink'],
} as const;

export { DEATH_CHOICES, DEATH_COLORS, DEATH_STAGES };
