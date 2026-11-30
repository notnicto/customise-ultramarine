# Ultramarine Customisation Pack Generator

A static GitHub Pages website that creates a Minecraft Bedrock `.mcpack` in the browser.

## Publish with GitHub Pages

1. Create a GitHub repository (for example, `ultramarine-customisation-pack-generator`).
2. Upload `index.html` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Open the published Pages URL.

## Generated pack structure

```text
Ultramarine-customisation-pack.mcpack
├── manifest.json
├── ui/
│   └── global variables.json
└── pack_icon.png
```

The manifest minimum engine version is fixed at `1.26.0`; the internal pack version is fixed at `1.0.0`. Quick Loot and HUD Navigation each use a three-choice dropdown. Developer Mode is placed last and displays a warning when enabled. The layout adapts to desktop and mobile screens.

The generator uses JSZip from cdnjs, so the visitor needs an internet connection when opening the page. The pack itself is generated locally in the browser. The icon is generated as a PNG at download time.

## Custom pack icon

Upload your own `pack_icon.png` into the same repository folder as `index.html`. The generator copies that exact image into the root of the `.mcpack`; it no longer draws an icon automatically. Use a square PNG (commonly 256×256).

## Changing the initial website selections

In `index.html`, change the `selected` attribute on the `<option>` elements for `quickLootMode` and `navigationMode`. For example, `value="all" selected` makes All quick loot the initial selection. For the Hide HUD and Developer Mode switches, add or remove the `checked` attribute on their checkbox inputs. These are the website's initial selections; the generated pack uses whatever choices are selected when Generate is clicked.
