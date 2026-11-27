# Changelog

## v1.2.6 - 2026-11-27
- SVG geometry measured in pixels from the original PNG card: body, display circle (lower, centered under labels), ring, Wi-Fi, grille and title.
- Halftone grille with dots growing towards the bottom, like the original.
- Canvas 480x327 to match original card height.


## v1.2.6 - 2026-11-27
- SVG geometry measured in pixels from the original PNG card: body, display circle (lower, centered under labels), ring, Wi-Fi, grille and title.
- Halftone grille with dots growing towards the bottom, like the original.
- Canvas 480x327 to match original card height.


## v1.2.5 - 2026-11-27
- Purifier body and grille moved so the display circle is horizontally centered in the body (axis x=329).


## v1.2.4 - 2026-11-27
- Display circle centered on the PM2.5 / temperature / humidity labels (cx 329, cy 92).
- Ring and Wi-Fi icon aligned to the new circle.


## v1.2.3 - 2026-11-27
- All control positions, sizes and colors restored 1:1 from the original card (power icon 80px).
- Original card border (turquoise, radius 18px) applied.
- Grille perforation with density gradient like the original artwork.


## v1.2.2 - 2026-11-27
- SVG geometry measured from the original PNG card (480x321): display circle, ring, Wi-Fi and title positions.
- PM2.5, temperature, humidity, filter and motor labels restored to the original positions and sizes.
- SVG URL versioned to avoid browser cache.
- Removed forced grid height (empty space under the card).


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
