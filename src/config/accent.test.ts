import { describe, expect, it } from 'vitest';
import { acento, mezcla } from './accent';

// Valores de `accent --at HH:MM --show` en pat0top
describe('acento', () => {
  it('coincide con pat0top', () => {
    const casos: [number, string][] = [
      [10 * 60, '#d4a04c'],
      [0, '#8c80d0'],
      [19 * 60 + 10, '#c3634e'],
      [6 * 60 + 47, '#ce956f'],
      [21 * 60 + 30, '#a16897'],
      [23 * 60 + 59, '#8c80d0']
    ];
    for (const [m, c] of casos) expect(acento(m)).toBe(c);
    expect(mezcla('#161313', '#c3634e', 0.3)).toBe('#452a24');
  });
});
