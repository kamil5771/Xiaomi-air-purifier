# Changelog

## v1.2.1 - 2026-11-27
- Matched the reference card geometry: wider, shorter purifier, smaller circular display and footer inside the card.
- Repositioned and resized PM2.5, temperature and humidity overlay to align with SVG coordinates.
- Kept Wi-Fi icon, visual editor and controls.


## v1.2.0 - 2026-11-27
- Added Lovelace visual editor with native entity pickers and script service inputs.
- Added config-changed persistence and configurable script service mappings.
- Kept SVG layout and existing controls unchanged.


## v1.1.2 - 2026-11-27
- Increased circular display diameter and PM2.5, temperature and humidity text sizes to match the reference.
- Restored Wi-Fi symbol in the display as an SVG decoration.
- Enlarged and centered footer title inside the card.


## v1.1.1 - 2026-11-27
- Fixed `this._inner.setConfig is not a function` by using Home Assistant `loadCardHelpers().createCardElement()` to initialize the native picture-elements card.
- Added safe asynchronous rendering and error handling.


## v1.1.0 - 2026-11-27
- Refined SVG proportions and regular fine grille.
- Reduced oversized power icon and display, improved metric alignment.
- Centered footer title within the SVG and preserved original controls.

## v1.0.0 - 2026-11-27
- Initial HACS dashboard repository.
