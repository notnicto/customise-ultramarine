# Ultramarine Customisation Pack Generator

A lightweight, browser-based generator for the **Ultramarine
customisation pack** for Minecraft Bedrock Edition.

Choose your preferred settings on the website and download a
ready-to-import `.mcpack` file. The pack is generated locally in your
browser.

## Features

- Generate an `.mcpack` directly from the website.
- Configure Quick Loot:
  - **All quick loot** --- enables all quick loot features (may
    reduce FPS).
  - **Chest quick loot** --- enables quick loot only on chest
    screens.
  - **No quick loot** --- disables both quick loot options.
- Configure HUD Navigation:
  - **Digital time and direction** --- displays digital time and
    direction on the HUD (may reduce FPS).
  - **Vanilla clock and compass** --- uses the vanilla clock and
    compass HUD display.
  - **No navigation display** --- disables both navigation options.
- Toggle Hide HUD.
- Toggle Developer Mode, with a warning displayed when it is enabled.
- Preview the generated `global variables.json` before downloading.
- Use a custom `pack_icon.png` supplied in the repository.

## Generated pack structure

The downloaded `.mcpack` contains:

```text
Ultramarine-customisation-pack.mcpack
├── manifest.json
├── ui/
│   └── global variables.json
└── pack_icon.png
```

## Notes

- The website uses JSZip from cdnjs to create the `.mcpack`, so an
  internet connection is required when loading the generator.
- Pack generation happens in the browser; no backend or account is
  required.
- The generated `global variables.json` contains the settings selected
  on the page.

---

**Ultramarine** · Minecraft Bedrock customisation pack
