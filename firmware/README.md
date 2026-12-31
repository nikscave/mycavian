# Public firmware assets

These files are generated from the private Cavian2 repository by
`firmware/cavian_host/scripts/export_public_firmware.py` after a **non-persist**
build (`build.sh` without `--persist`).

- `manifest-update.json` — ESP Web Tools manifest for updates on an existing Cavian board: bootloader, partitions, boot_app0 and app, leaving LittleFS untouched (keeps Wi-Fi, patterns, Track, UI state and WAV samples).
- `manifest-full.json` — full fresh install: bootloader, partitions, boot_app0, app and default LittleFS (erases user data).
- `version.json` — version, build timestamp, source commit, file sizes and SHA-256 checksums.
- `cavian-laneshift-<version>-app.bin` — application image at `0x10000`.
- `cavian-laneshift-<version>-littlefs.bin` — default LittleFS image at `0x210000`.
- `bootloader.bin` (`0x1000`), `partitions.bin` (`0x8000`), `boot_app0.bin` (`0xe000`).

The source code lives in the private Cavian2 repository. Do not commit source
or a `--persist` filesystem image here.
