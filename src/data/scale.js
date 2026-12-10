// A stretched time scale: ancient centuries are squeezed, recent ones get more room,
// because most writers in the atlas lived after 1750.
import { THIS_YEAR } from './atlas.js';

const STOPS = [[-800, 0], [500, 0.14], [1400, 0.28], [1750, 0.44], [1900, 0.72], [THIS_YEAR + 4, 1]];

export function pos(year) {
  const y = Math.max(STOPS[0][0], Math.min(STOPS[STOPS.length - 1][0], year));
  for (let i = 1; i < STOPS.length; i++) {
    const [y0, p0] = STOPS[i - 1];
    const [y1, p1] = STOPS[i];
    if (y <= y1) return p0 + ((y - y0) / (y1 - y0)) * (p1 - p0);
  }
  return 1;
}

export const yearLabel = (y) => (y < 0 ? `${-y} BCE` : `${y}`);
