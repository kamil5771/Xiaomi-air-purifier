# Mi Air Purifier 3H SVG Card (v1.2.6)

A vector-based Home Assistant dashboard card for Xiaomi Mi Air Purifier 3H, using native `picture-elements` controls and a bundled SVG asset. No PNG images.

## Installation with HACS

1. Create a public GitHub repository named `mi-air-purifier-3h-card` and upload **all repository files**.
2. In HACS, add this GitHub repository as a **Dashboard** custom repository.
3. Install it and reload Home Assistant frontend.
4. Add a Manual card to a dashboard:

```yaml
type: custom:mi-air-purifier-3h-card
```

The bundled JavaScript and SVG are installed together in `www/community/mi-air-purifier-3h-card/` by HACS. No `/config/www/purifier` copy is needed.

## Requirements

- Home Assistant with HACS and the native Picture Elements card.
- The entities, helpers, and scripts referenced in the original YAML must exist. This project does **not** create them.

## Visual editor

Open the card in the Home Assistant dashboard editor and use the visual editor to select device entities, sensors, helpers and scripts. All fields are optional: leaving defaults preserves the original setup. Script fields use service names such as `script.favorite_up`.

## Entity mapping

Default entity IDs are based on the author's original setup. To replace any entity ID, use the optional `entities` map:

```yaml
type: custom:mi-air-purifier-3h-card
entities:
  fan.zhimi_de_407512436_mb3_s_2_air_purifier: fan.my_purifier
  sensor.pm2_5_mieszkanie: sensor.my_pm25
```

Mapping applies to entity references in card elements and service data. Other helpers and scripts must be configured in Home Assistant.

## Features

- Power toggle with confirmation, more info, child lock, LED brightness, sound, application control.
- Auto, Night, Fan and Favorite modes; 3 fan levels; Favorite +/- controls.
- PM2.5, temperature, humidity, filter life and motor speed.
- SVG background, native MDI icons, no raster images.

## Files

- `dist/mi-air-purifier-3h-card.js`: HACS dashboard resource.
- `dist/mi_air_purifier_3h.svg`: bundled SVG artwork.
- `examples/card.yaml`: ready-to-use dashboard configuration.
- `examples/original-picture-elements.yaml`: standalone YAML (requires copying the SVG manually).

## Notes

The vector art is an original schematic illustration, not an official Xiaomi asset. Dynamic PM2.5 values overlay the black display. The project has not been tested against a live Home Assistant installation.

## License

MIT. See [LICENSE](LICENSE).
