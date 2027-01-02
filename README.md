# Cavian LaneShift

**An open DIY Eurorack sequencer & synth in 6 HP — public proof of concept by [YourModulesMayVary](https://instagram.com/yourmodulesmayvary).**

[**Live site**](https://nikscave.github.io/mycavian/) · [**Try the Studio demo**](https://nikscave.github.io/mycavian/studio.html) · [**VCV Rack module preview**](https://nikscave.github.io/Cavian-LaneShift/) · [**Kit concepts**](https://nikscave.github.io/mycavian/#kits) · [**Instagram @yourmodulesmayvary**](https://instagram.com/yourmodulesmayvary)

![Cavian LaneShift — module front panels and Studio web UI](assets/readme-hero.png)

## The module

8 lanes × 8 steps, 8 gate/trigger outputs, a master clock and stereo audio in 6 HP. The browser Studio is served by the module itself, so patterns, timing and audio stay on the hardware even if the laptop closes, the browser disconnects, or the phone sleeps; reconnecting simply reattaches to the playing state. See [Technical details](https://nikscave.github.io/mycavian/technical.html) for hardware, firmware, timing and API specs.

<table>
<tr>
<td width="30%" valign="top">
  <img src="assets/panel-cobalt.png" width="190" alt="Cavian LaneShift 6 HP front panel — Cobalt">
  <br>
  <sub><b>Cobalt</b> — 6 HP front panel, 30 × 128.5 mm, 11 jacks</sub>
</td>
<td width="70%" valign="top">
  <img src="assets/studio-demo.png" width="320" alt="Cavian Studio web UI screenshot — Patterns bank grid with A–H columns and Track controls">
  <br>
  <sub><b>Cavian Studio</b> — drag-paint 8×8 grid, Patterns A–H across 8 Pattern banks, 8 channel voices, swing, loops, Track builder, Live mode with Step 1 timing, the bundled <b>Iron Bells</b> drum-forward factory techno demo, the <b>Aurora Circuit</b> future/ambient starter, the original <b>Laser Cathedral</b>, <b>Oracle Machine</b> and <b>Neon Foundry</b> techno tracks, long 8/16-bar packs and synth controls. Try it <a href="https://nikscave.github.io/mycavian/studio.html">live in your browser</a>.</sub>
</td>
</tr>
</table>

### Panel colourways

<table>
<tr>
<td align="center"><img src="assets/panel-cobalt.png" width="130" alt="Cobalt front panel"><br><sub>Cobalt</sub></td>
<td align="center"><img src="assets/panel-ivory.png" width="130" alt="Ivory front panel"><br><sub>Ivory</sub></td>
<td align="center"><img src="assets/panel-oxide.png" width="130" alt="Oxide front panel"><br><sub>Oxide</sub></td>
<td align="center"><img src="assets/panel-green.png" width="130" alt="Emerald front panel"><br><sub>Emerald</sub></td>
</tr>
</table>

## The hardware

<table>
<tr>
<td width="50%" align="center"><img src="assets/main-board.svg" width="150" alt="LaneShift rev5 Main PCB"><br><sub><b>Main PCB</b> — 4-layer, 29 × 108 mm · ESP32-WROOM-32E/UE, 74HCT595, PCM5102A</sub></td>
<td width="50%" align="center"><img src="assets/jacks-board.svg" width="150" alt="LaneShift rev5 Jacks PCB"><br><sub><b>Jacks PCB</b> — 2-layer, 21 parts · 11 × PJ398SM jacks + 1 kΩ gate resistors</sub></td>
</tr>
</table>

- **Timing:** dedicated core-1 sequencer with a hardware wake timer; 20–600 BPM, 10 ms trigger pulses, gates hold for the step, 2 ms master clock pulse.
- **Audio:** PCM5102A I²S DAC at 44.1 kHz / 16-bit, 8 hosted synth lanes across two stereo buses, 64 built-in voices (including 808/909 kits) plus custom one-shot WAV samples, and multi-mode filters on the Drums, VCO and Sub buses.
- **Patterns:** 64 Patterns across 8 Pattern banks × 8 columns (A–H) stored on LittleFS, device-authoritative live state, named device snapshots and autosave on stop.
- **Control:** Wi-Fi station/hotspot with mDNS and failsafe AP (saved credentials are mirrored in NVS so reflashes keep the main Wi-Fi), HTTP + WebSocket host API, USB-C programming with CH340C auto-reset.

## First launch

No app, no account, no setup password:

1. Power up the module. It opens the open Wi-Fi hotspot **`Cavian-Setup`** (no password).
2. Join it from your phone/tablet/PC. The captive portal should open automatically; otherwise open **`http://cavian.local`** or **`http://192.168.4.1`**.
3. Pick your 2.4 GHz home Wi-Fi, enter its password, and save/reboot. The module joins your network and lives at **`http://cavian.local`** — Studio is at **`http://cavian.local/studio.html`**. If it can't join the saved network, it automatically reopens the open **`Cavian-Setup`** hotspot.

Why `cavian.local`: it’s short, brand-matched, easy to type and uses the standard mDNS `.local` suffix; it works on Mac/iOS/Windows/modern Android, and the setup hotspot’s captive DNS resolves the same name. `192.168.4.1` and the router-assigned IP always remain as fallbacks. You can rename the hotspot or add a WPA2 password later in Settings.

## Cavian LaneShift for VCV Rack

Cavian LaneShift is also a **full native 24 HP VCV Rack module** under the **YourModulesMayVary** brand. It runs standalone with its own clock, canonical pattern memory, 8 gate/trigger outputs, master clock, reset and two routable audio buses — and is designed to share patterns with the ESP32 and the browser Studio.

[![Cavian LaneShift 24 HP VCV Rack module preview](assets/vcv-module-preview.png)](https://nikscave.github.io/Cavian-LaneShift/)

- **Dense 24 HP panel:** 8×8 drag-paint grid, lane gutter with mute, status display and dual output patch bay. LaneShift hardware L3 styling — Barlow Condensed labels, IBM Plex Mono telemetry, two-bar mark, connected pill labels, twin-trace braid, custom dark knobs, illuminated Run button, dark screws and color-coded metal jack nuts (clock in coral, reset in yellow, clock out cyan, reset out green, gates amber, OUT 1 lime, OUT 2 blue). The legacy Group/Preset knobs are replaced by a **BANK · PATTERN** matrix selector.
- **Editable sounds on the panel:** per-lane **VOICE** menu (35 voices across Drums, Synth and FX), **MUTE**, **AUDITION**, and an 8-step vertical **NOTE** pitch strip.
- **OUT 1 / OUT 2 sends:** every lane has independent SEND 1 / SEND 2 levels (default split CH1–4 → OUT 1, CH5–8 → OUT 2) with live output meters.
- **Interactive preview:** <https://nikscave.github.io/Cavian-LaneShift/>
- **Source and builds:** <https://github.com/nikscave/Cavian-LaneShift>
- **Status:** v2.4.2 preview builds for Linux, macOS (Intel + Apple Silicon) and Windows are available on [GitHub Releases](https://github.com/nikscave/Cavian-LaneShift/releases/latest).
- **Follow the build:** [@yourmodulesmayvary on Instagram](https://instagram.com/yourmodulesmayvary)

## Firmware updates & WAV portal

End users can install or update the module from a normal desktop browser — no toolchain needed:

- **Installer & device portal:** <https://nikscave.github.io/mycavian/install.html>
- **Fresh install (new board or reset):** writes bootloader, partition table, app and a default LittleFS image (replaces patterns, saved library, Track, settings and samples); recommended first install for a blank module. From 2.0.0-alpha.8, Wi-Fi credentials are also mirrored in ESP32 NVS so a reflash keeps reconnecting to the main Wi-Fi (a first install from older firmware starts on `Cavian-Setup`).
- **Update existing board:** writes bootloader, partition table, boot_app0 and app but leaves LittleFS at `0x210000` untouched; keeps Wi-Fi settings, patterns, saved library, Track, UI state and uploaded WAV samples. The Studio and hub/settings pages live in LittleFS, so Update keeps the existing on-board Studio version; the WAV portal is served by the app and matches the installed firmware.
- **Device reset:** in Studio open **More → Reset device** (or the Settings page) to erase the module with a confirmation step. Choose **Delete content only** to erase patterns, saved Tracks/Patterns/Sets library, snapshots, samples, Track/actions/audio state and settings while keeping Wi-Fi/network config (the board reconnects automatically), or **Delete content + network config** to also clear Wi-Fi credentials and the NVS mirror so the board restarts into the open `Cavian-Setup` hotspot. Saved library entries and local snapshots mirrored in this browser stay until you clear browser data; the browser's module snapshot mirror is cleared so erased slots do not auto-restore.
- **WAV upload portal:** after the module is on Wi-Fi (or in setup hotspot mode), open `http://cavian.local/samples.html` (fallback `http://192.168.4.1/samples.html`) to drag & drop WAV files straight to the module. It is served by the firmware app itself, so a firmware update keeps it current without touching user data. On a PC you can browse a mounted network share from the file picker.

The firmware manifests and compiled binaries live under [`firmware/`](firmware/) in this public repo. The **Cavian2 source stays private**; a private release script (`firmware/cavian_host/scripts/export_public_firmware.py`) exports only the compiled app/LittleFS/bootloader/partition images, ESP Web Tools manifests and checksums into `firmware/`. Build public releases **without `--persist`** so no local Wi-Fi or patterns are included.

## Try it

The **Studio demo** is a static, offline build of the web UI with browser Web Audio:

- [Open Studio demo](https://nikscave.github.io/mycavian/studio.html)
- **Live mode:** open **More → Live mode** for a full-screen performance surface with **8 big touch buttons** built from your action slots. New sessions start with an editable deck: **Mute CH1–CH6**, **Start / Stop** and **Full Mix** — single-channel mutes toggle only that lane and show Muted/Live state. **Step 1** (on by default) queues musical taps for the first step after the current 8 steps; tap a queued button again to cancel, and Start / Stop stays immediate. Queued buttons pulse, keys **1–8** fire slots, and `#live` keeps Live mode across reloads. Live menu → **Edit action slots** edits buttons in place with quick presets; the Live menu also sets Step 1, changes sound or exits back to Studio.
- **Sound board on every channel — per Pattern:** tap a lane name in Studio, then use the **Sound board** to tap any of the 65 voices — grouped under All, Drums, 808, 909, Synth, FX and Custom — to audition it and apply it to that Pattern's channel immediately. Each Pattern keeps its own 8 sounds, so **Copy** duplicates the sounds with the pads and changing a sound on the copy leaves the original Pattern untouched. Switch the Sound board scope to **All Patterns** to change the same channel across all 64 Patterns with preview, confirmation and Undo. Auditioning plays through the browser monitor even when Studio audio is routed to the module.
- **Drum library + 808/909 kits:** the new **Drum library** filter in Songs & starters includes 15 common beat packs from Matt Tinkler’s “How To Write Drums for ANY Electronic Music Genre” — foundation, four-on-the-floor, 2-step at garage/breaks/DnB tempos, half-time dubstep/trap, syncopation, 1/8 and 1/16 swing, a 2-bar variation and a 4-bar tom fill — plus 2 808 packs and blank 808/909 kits. The 19 new voices are original synthesis models (no samples), bringing Studio to 64 built-in voices.
- **Piano/synth starters + long packs:** Songs & starters includes four piano/synth starter songs and four long packs (8-bar = 16 Patterns across Banks 1–2; 16-bar = 32 Patterns across Banks 1–4). Switch the sheet to **Add patterns** to merge a pack's patterns and notes into empty slots without deleting existing patterns, Track, voices or BPM.
- **Multi-mode filters:** **More → Output FX** gives DRUMS, VCO and SUB independent filters — LP 12, LP 24, HP 12, HP 24, BP 12, Notch, Peak, Comb + and Comb − — with Cutoff and Resonance, alongside VCO/Sub chorus, drive and reverb. Filter settings sync to the module (`busFx`).
- **Starts on a blank grid:** fresh public Studio and fresh modules open on a **blank Pattern** at 124 BPM with six drum lanes plus Sub Bass and Pluck (and the default Live deck), so the first screen stays calm. Saved browser sessions are kept; ready-made tracks such as **Laser Cathedral** remain in Songs & starters.
- **Saved Patterns, Tracks and Sets:** open **Patterns → Tools → Save Pattern**, **Track → Save Track** or build a Set. The library is stored on the module (`/api/host/library`) and mirrored in this browser, so saved Patterns/Tracks/Sets persist across reloads, a different browser/origin and device reboots — and travel inside snapshots too.
- **Phone + module audio:** open the sound chip in Studio and pick **Audio routing → Both** to play sound in the browser/phone while the module keeps sending its 8 gate triggers and audio outputs. **Module** is module-only; **Phone** plays only in the browser/phone and mutes the module DAC/gates.
- **New here?** Tap **Songs & starters → Blank Grid**, tap KICK on **1·2·3·4** and SNARE on **2·4**, then open **Patterns** and tap **Copy** to duplicate it into the next empty Pattern (B). Edit B, open **Track** and add both parts, then press **Play Track**. Changes auto-save. Tap **Track → Save Track**, then open **Sets** to chain saved Tracks into named sections like Intro, Groove and Breakdown and press **Play Set**. **Patterns → Tools → Save Pattern** keeps reusable Patterns that can be loaded into any Pattern or added to a Track; Snapshots include the saved Tracks, Patterns and Sets library.
- [Landing page](https://nikscave.github.io/mycavian/)
- [DIY Kit and Full Kit concepts](https://nikscave.github.io/mycavian/#kits)

This is a **proof of concept**. Kit contents, pricing and availability are not final, and nothing is currently for sale. Interest / feedback links on the site open GitHub issues here.

### Moving a beat to the module

Snapshots are split into two libraries:

- **This browser** — saved in this browser on your phone/tablet/PC; works offline and stays with that browser.
- **Module slots** — the module’s 8×8 snapshot library (1·1–8·8), shown when connected.

To carry a beat between them:

1. In the public Studio, edit your pattern, open **Snapshots**, choose **Save**, and click **Save new snapshot in this browser** (or use your existing local snapshot).
2. Click **Export** beside the snapshot (or **Export current**) to download a `.cavian-snapshot.json`.
3. Join the module’s Wi-Fi and open `http://<device-ip>/studio.html`.
4. Stop transport, open **Snapshots → Module slots**, expand **Import file to module**, and choose the file.
5. It appears in a module slot and can be loaded from any browser connected to the module.

## Repo contents

- `index.html` — product advert / landing page: hero, features, rev5 hardware, VCV Rack preview, kit concept cards.
- `technical.html` — technical details: hardware, timing, firmware architecture, host API, connectivity and VCV Rack sync.
- `install.html` — browser firmware installer (ESP Web Tools / Web Serial) + WAV portal links.
- `firmware/` — public release assets: app/LittleFS/bootloader/partition images, ESP Web Tools manifests and `version.json`.
- `vendor/esp-web-tools/` — vendored ESP Web Tools browser flasher module.
- `studio.html` — standalone public Studio demo (fonts inlined, no host bridge).
- `assets/` — panel colourways, rev5 board previews, hero/readme images, self-hosted fonts (Barlow / IBM Plex Mono, SIL OFL).
- `assets/studio-demo.png` — screenshot of the Studio web UI.
- `assets/vcv-module-preview.png` — preview of the Cavian LaneShift 24 HP VCV Rack module.

### Updating the Studio demo

The Studio UI lives in the private `Cavian2` repo. Regenerate the public single-file build there with:

```sh
python3 firmware/cavian_host/scripts/prepare_data.py --out /tmp/studio-public --public
cp /tmp/studio-public/studio.html ./studio.html
```

GitHub Pages serves this repository from `main` / root.
### Visitor counter

The public site (`index.html`, `technical.html`, `install.html`) and public Studio use a shared site-styled unique-visitor counter (`assets/visitors.js` + `assets/visitors.css`). It calls the CountAPI JSON counter on Cloudflare (`countapi.mileshilliard.com`) with a timed `fetch` + CORS: the first visit in a browser sends `hit` and later visits send `get` (one visit per browser via a localStorage marker). Abacus JSONP is kept only as a fallback, and `—` shows if both are unavailable. Keeping the primary on Cloudflare avoids Firefox stalling while looking up the Abacus hostname. Site pages show the counter in a centered footer strip at the bottom of the page; the public Studio shows a compact chip under **More → Site visitors** and the full pill in **Help & guide**. The script is disabled on localhost, automated browsers and module-hosted Studio pages.
