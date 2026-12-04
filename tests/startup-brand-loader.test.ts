import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { StartupBrandLoader } from '../src/components/startup-brand-loader';

describe('approved startup composition', () => {
  it('uses the supplied one-shot composition without mounting it in navigation', () => {
    const rendered = renderToStaticMarkup(createElement(StartupBrandLoader));
    expect(rendered).toContain('homes-startup-lockup-light.gif');
    expect(rendered).toContain('homes-startup-lockup-dark.gif');
    expect(rendered).toContain('prefers-reduced-motion: reduce');
    expect(rendered).toContain('homes-startup-lockup-light-poster.png');
    for (const theme of ['light', 'dark']) {
      const gif = readFileSync(new URL(`../public/brand/homes-startup-lockup-${theme}.gif`, import.meta.url));
      expect(gif.toString('ascii', 0, 6)).toMatch(/^GIF8[79]a$/);
      expect(gif.includes(Buffer.from('NETSCAPE2.0'))).toBe(false);
    }
    const frame = readFileSync(new URL('../src/components/site-frame.tsx', import.meta.url), 'utf8');
    expect(frame).not.toContain('StartupBrandLoader');
    expect(rendered).not.toMatch(/button|Replay|Auto-loop/);
  });
});
