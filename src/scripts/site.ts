/** Site-wide behaviour, loaded on every page. Each module no-ops if its markup is missing. */
import { initTheme } from './theme';
import { initHeader } from './header';
import { initReveal } from './reveal';
import { initGear } from './gear';
import { initPalette } from './palette';
import { initCopy } from './copy';
import { initFilters } from './filter';
import { initStars } from './stars';

for (const init of [initTheme, initHeader, initReveal, initGear, initPalette, initCopy, initFilters, initStars]) {
  try {
    void init();
  } catch (err) {
    console.error(err); // one broken feature should never take down the rest
  }
}
