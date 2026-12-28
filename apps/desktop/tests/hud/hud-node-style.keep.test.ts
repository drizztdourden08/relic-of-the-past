/* @layer test @kind test */
import { describe, expect, it } from 'vitest';
import defaultJson from '@rotp/hud/data/layouts/default.json';
import { tryLoadLayout } from '@rotp/hud';
import type { HudBoxStyle } from '@rotp/hud';
import { required } from '@rotp/asset-extraction/testing';
import { OUTLINE_MAX_WIDTH } from '@app/compounds/HudNodeRenderer/behavior/hud-node-style.constants';
import { resolveNodeStyle } from '@app/compounds/HudNodeRenderer/behavior/resolve-node-style';
import { FIXTURE_COLOURS } from './fixture-colours.constants';
import { issueLines } from './issue-lines';

const edited = (change: (doc: Record<string, unknown>) => void): unknown => {
  const copy = JSON.parse(JSON.stringify(defaultJson)) as Record<string, unknown>;
  change(copy);
  return copy;
};

const rootOf = (doc: Record<string, unknown>): Record<string, unknown> =>
  required(((doc.screen as Record<string, unknown>).children as Record<string, unknown>[])[0], 'the first band');

const errorsOf = (value: unknown): string[] => {
  const result = tryLoadLayout(value);
  expect(result.ok, 'this document should have been refused').toBe(false);
  return result.ok ? [] : issueLines(result.errors);
};

describe('validating a node\'s style', { tags: ['critical'] }, () => {
  it('accepts background, border, radius, shadow, outline, tint and clip together', () => {
    const doc = edited((d) => {
      rootOf(d).style = {
        background: FIXTURE_COLOURS.navy,
        border: { width: 1, color: FIXTURE_COLOURS.shortWhite, style: 'dashed', sides: { top: true, bottom: false } },
        radius: [1, 2, 3, 4],
        shadow: [{ x: 1, y: 1, blur: 2, color: FIXTURE_COLOURS.shortBlack, inset: true }],
        outline: { width: 1, color: FIXTURE_COLOURS.shortRed },
        tint: { color: FIXTURE_COLOURS.shortGreen, mode: 'replace', amount: 0.5 },
        clip: true,
      };
    });
    const result = tryLoadLayout(doc);
    expect(result.ok, result.ok ? '' : issueLines(result.errors).join('\n')).toBe(true);
  });

  it('accepts a background bound to an expression, and a gradient', () => {
    const doc = edited((d) => {
      rootOf(d).style = {
        background: { gradient: 'linear', angle: { from: 'data', expr: 'armor * 10' }, stops: [{ at: 0, color: FIXTURE_COLOURS.shortBlack }, { at: 1, color: FIXTURE_COLOURS.shortWhite }] },
      };
    });
    const result = tryLoadLayout(doc);
    expect(result.ok, result.ok ? '' : issueLines(result.errors).join('\n')).toBe(true);
  });

  it('refuses an outline with no color, naming the path', () => {
    const errors = errorsOf(edited((d) => { rootOf(d).style = { outline: { width: 1 } }; }));
    expect(errors.some((e) => e.includes('.style.outline'))).toBe(true);
  });

  it('refuses a radius array of the wrong length', () => {
    const errors = errorsOf(edited((d) => { rootOf(d).style = { radius: [1, 2, 3] }; }));
    expect(errors.some((e) => e.includes('.style.radius'))).toBe(true);
  });

  it('refuses an unknown style key', () => {
    const errors = errorsOf(edited((d) => { rootOf(d).style = { glow: true }; }));
    expect(errors.some((e) => e.includes("unknown key 'glow'"))).toBe(true);
  });

  it('refuses a tint with an unparseable amount, naming the expression', () => {
    const errors = errorsOf(edited((d) => {
      rootOf(d).style = { tint: { color: FIXTURE_COLOURS.shortWhite, amount: { from: 'data', expr: '((' } } };
    }));
    expect(errors.some((e) => e.includes('.style.tint.amount'))).toBe(true);
  });
});

describe('validating a grid container', { tags: ['critical'] }, () => {
  it('accepts columns, rows, gap, justifyItems, alignItems and guide', () => {
    const doc = edited((d) => {
      const root = rootOf(d);
      delete root.direction;
      delete root.justify;
      delete root.align;
      delete root.wrap;
      root.layout = 'grid';
      root.columns = [{ px: 20 }, 'fill'];
      root.rows = ['auto'];
      root.gap = { x: 2, y: 2 };
      root.justifyItems = 'center';
      root.alignItems = 'stretch';
      root.guide = { show: true, color: FIXTURE_COLOURS.guideMagenta };
    });
    const result = tryLoadLayout(doc);
    expect(result.ok, result.ok ? '' : issueLines(result.errors).join('\n')).toBe(true);
  });

  it('refuses a grid with no columns', () => {
    const errors = errorsOf(edited((d) => { rootOf(d).layout = 'grid'; }));
    expect(errors.some((e) => e.includes('columns'))).toBe(true);
  });

  it('refuses a flex-only key on a grid container', () => {
    const errors = errorsOf(edited((d) => {
      const root = rootOf(d);
      root.layout = 'grid';
      root.columns = [{ px: 20 }];
      root.direction = 'row';
    }));
    expect(errors.some((e) => e.includes("unknown key 'direction'"))).toBe(true);
  });
});

describe('resolveNodeStyle - the CSS half', { tags: ['critical'] }, () => {
  const boxCss = (style: HudBoxStyle | undefined, scope: Record<string, number>) => resolveNodeStyle(
    { kind: 'element', id: 'box', element: { type: 'spacer' }, style }, scope, { plate: 1, art: 1 },
  );

  it('a flat colour becomes a plain background', () => {
    expect(boxCss({background: FIXTURE_COLOURS.navy }, {})).toEqual({ background: FIXTURE_COLOURS.navy });
  });

  it('an absent style resolves to nothing - the render path a document with no style already takes', () => {
    expect(boxCss(undefined, {})).toEqual({});
  });

  it('radius, border and shadow become real CSS, resolved against the scope', () => {
    const css = boxCss({
      radius: { from: 'data', expr: 'armor' },
      border: { width: 2, color: FIXTURE_COLOURS.shortWhite },
      shadow: [{ x: 1, y: 2, blur: 3, color: FIXTURE_COLOURS.shortBlack }],
    }, { armor: 4 });
    expect(css.borderRadius).toBe('4px');
    expect(css.borderTopWidth).toBe('2px');
    expect(css.boxShadow).toBe('1px 2px 3px 0px #000');
  });

  it('outline width is CAPPED, even when the bound expression asks for more', () => {
    const capped = boxCss({outline: { width: 999, color: FIXTURE_COLOURS.shortRed } }, {});
    const small = boxCss({outline: { width: OUTLINE_MAX_WIDTH, color: FIXTURE_COLOURS.shortRed } }, {});
    expect(capped.filter).toBe(small.filter);
  });

  it('outline and tint combine into ONE filter - CSS allows exactly one', () => {
    const css = boxCss({outline: { width: 1, color: FIXTURE_COLOURS.shortRed }, tint: { color: FIXTURE_COLOURS.shortGreen } }, {});
    expect(typeof css.filter).toBe('string');
    expect((css.filter as string).includes('drop-shadow')).toBe(true);
    expect((css.filter as string).includes('data:image/svg+xml')).toBe(true);
  });

  it('clip becomes overflow: hidden', () => {
    expect(boxCss({clip: true }, {})).toEqual({ overflow: 'hidden' });
  });
});
