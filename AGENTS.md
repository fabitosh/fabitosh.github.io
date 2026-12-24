# fabio.earth: technical notes

## hrv.fabio.earth shares this design

[activity-hrv](https://github.com/fabitosh/activity-hrv) loads `assets/css/`, `assets/vendor/`, `assets/js/theme.js` and the favicon live from this site.

- Colour, type and spacing changes reach it on their own.
- Renaming or removing CSS variables, classes or asset paths can break it: open hrv.fabio.earth after such a change.
- Its header, nav and footer are a copy: carry changes in `_includes/layout.njk` over to its `web/index.html` by hand.
