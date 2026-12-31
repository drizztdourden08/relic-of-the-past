/* @layer shared-sanctuary @kind constants */
const REPORTER_PLATFORMS = [
  { id: 'discord', label: 'Discord' },
  { id: 'github', label: 'GitHub' },
  { id: 'reddit', label: 'Reddit' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'twitch', label: 'Twitch' },
  { id: 'bluesky', label: 'Bluesky' },
  { id: 'mastodon', label: 'Mastodon' },
  { id: 'x', label: 'X' },
  { id: 'steam', label: 'Steam' },
  { id: 'other', label: 'Other' },
] as const;

const MAX_REPORTER_NAME_CHARS = 64;

const HIDDEN_CHARS = /[\p{Cc}\p{Zl}\p{Zp}\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/u;

const MASTODON_NAME = /^@[\w.-]+@[\w-]+(?:\.[\w-]+)+$/;

export { HIDDEN_CHARS, MASTODON_NAME, MAX_REPORTER_NAME_CHARS, REPORTER_PLATFORMS };
