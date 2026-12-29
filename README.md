# Cavian LaneShift — public proof of concept

This is the static public-facing proof-of-concept site for **Cavian LaneShift**, an open DIY Eurorack sequencer + synth built on an ESP32.

Live demo (GitHub Pages): <https://nikscave.github.io/mycavian/>

## What's here

- `index.html` — product advert / landing page: hero, feature overview, rev5 hardware, DIY Kit and Full Kit concepts, and a link to the browser Studio demo.
- `studio.html` — standalone public build of the Studio UI (offline browser Web Audio demo, no ESP32 host bridge injected).
- `assets/` — panel colourways, rev5 Main/Jacks board previews, self-hosted fonts, and a Studio screenshot.

This is a **proof of concept**. Kit contents, pricing and ordering are not final, and nothing is currently for sale.

## Notes

- `studio.html` is generated from the private `Cavian2` repository's `prototype/mockup/studio.html` via `firmware/cavian_host/scripts/prepare_data.py --out <dir> --public` (fonts inlined, no device bridge).
- The Studio demo runs entirely in the browser. In this POC, saved patterns are in-memory only; browser-local snapshot storage and snapshot import onto the ESP32 are planned next.
- Panel artwork and board previews are from the LaneShift design files. Fonts are Barlow / IBM Plex Mono under the SIL Open Font License.
- `index.html` is hand-authored static HTML/CSS/JS — no build step or server required.

## Updating

Regenerate the public Studio bundle:

```sh
python3 firmware/cavian_host/scripts/prepare_data.py --out /tmp/studio-public --public
cp /tmp/studio-public/studio.html website/studio.html
```

Then commit and push this repository; GitHub Pages serves it from `main` / root.
