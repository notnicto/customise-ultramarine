const $ = (id) => document.getElementById(id);

// Existing Ultramarine customization settings.
function getVariables() {
  const quickMode = $("quickLootMode").value;
  const navigationMode = $("navigationMode").value;
  return {
    $is_quick_loot_enabled: quickMode === "all",
    $is_chest_loot_enabled: quickMode === "chest",
    $is_dev_mode: document.querySelector('[data-key="$is_dev_mode"]').checked,
    $is_direction_enabled: navigationMode === "digital",
    $is_compass_enabled: navigationMode === "vanilla",
    $hide_hud_enabled: document.querySelector('[data-key="$hide_hud_enabled"]')
      .checked,
  };
}

document
  .querySelector('[data-key="$is_dev_mode"]')
  .addEventListener("change", (event) => {
    $("devWarning").hidden = !event.target.checked;
  });

function uuid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 3) | 8).toString(16);
  });
}

async function loadPackIcon() {
  const response = await fetch("pack_icon.png");
  if (!response.ok)
    throw new Error(
      "pack_icon.png was not found. Put your PNG beside index.html in the GitHub repository.",
    );
  const blob = await response.blob();
  if (blob.type && blob.type !== "image/png")
    throw new Error("pack_icon.png must be a PNG image.");
  return blob;
}

// Skin-to-totem UV map extracted from the supplied converter JavaScript.
const totemRegions = [
  { sx: 8, sy: 8, sw: 8, sh: 8, dx: 4, dy: 0, dw: 8, dh: 8 },
  { sx: 40, sy: 8, sw: 8, sh: 8, dx: 4, dy: 0, dw: 8, dh: 8 },
  { sx: 20, sy: 20, sw: 8, sh: 12, dx: 4, dy: 8, dw: 8, dh: 5 },
  { sx: 20, sy: 36, sw: 8, sh: 12, dx: 4, dy: 8, dw: 8, dh: 5 },
  { sx: 44, sy: 20, sw: 4, sh: 9, dx: 1, dy: 7, dw: 3, dh: 3 },
  { sx: 44, sy: 36, sw: 4, sh: 9, dx: 1, dy: 7, dw: 3, dh: 3 },
  { sx: 44, sy: 29, sw: 4, sh: 3, dx: 2, dy: 10, dw: 2, dh: 1 },
  { sx: 44, sy: 45, sw: 4, sh: 3, dx: 2, dy: 10, dw: 2, dh: 1 },
  { sx: 36, sy: 52, sw: 4, sh: 9, dx: 12, dy: 7, dw: 3, dh: 3 },
  { sx: 52, sy: 52, sw: 4, sh: 9, dx: 12, dy: 7, dw: 3, dh: 3 },
  { sx: 36, sy: 61, sw: 4, sh: 3, dx: 12, dy: 10, dw: 2, dh: 1 },
  { sx: 52, sy: 61, sw: 4, sh: 3, dx: 12, dy: 10, dw: 2, dh: 1 },
  { sx: 4, sy: 20, sw: 4, sh: 4, dx: 5, dy: 13, dw: 3, dh: 1 },
  { sx: 4, sy: 36, sw: 4, sh: 4, dx: 5, dy: 13, dw: 3, dh: 1 },
  { sx: 4, sy: 24, sw: 4, sh: 4, dx: 6, dy: 14, dw: 2, dh: 1 },
  { sx: 4, sy: 40, sw: 4, sh: 4, dx: 6, dy: 14, dw: 2, dh: 1 },
  { sx: 4, sy: 28, sw: 4, sh: 4, dx: 7, dy: 15, dw: 1, dh: 1 },
  { sx: 4, sy: 44, sw: 4, sh: 4, dx: 7, dy: 15, dw: 1, dh: 1 },
  { sx: 20, sy: 52, sw: 4, sh: 4, dx: 8, dy: 13, dw: 3, dh: 1 },
  { sx: 4, sy: 52, sw: 4, sh: 4, dx: 8, dy: 13, dw: 3, dh: 1 },
  { sx: 20, sy: 56, sw: 4, sh: 4, dx: 8, dy: 14, dw: 2, dh: 1 },
  { sx: 4, sy: 56, sw: 4, sh: 4, dx: 8, dy: 14, dw: 2, dh: 1 },
  { sx: 20, sy: 60, sw: 4, sh: 4, dx: 8, dy: 15, dw: 1, dh: 1 },
  { sx: 4, sy: 60, sw: 4, sh: 4, dx: 8, dy: 15, dw: 1, dh: 1 },
];

const uploadedSkins = [];
let nextSkinId = 1;

function safeSkinId(filename, excludeSkin = null) {
  const stem = filename.replace(/\.[^.]+$/, "");
  let base = stem
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!base) base = "skin";
  if (!/^[a-z]/.test(base)) base = "skin_" + base;
  base = base.slice(0, 32);
  let candidate = base,
    suffix = 2;
  while (uploadedSkins.some((s) => s !== excludeSkin && s.id === candidate)) {
    candidate = (base.slice(0, 27) + "_" + suffix++).slice(0, 32);
  }
  return candidate;
}

function imageFromFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not read " + file.name));
    };
    img.src = url;
  });
}

function canvasBlob(canvas, type = "image/png") {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) =>
        blob ? resolve(blob) : reject(new Error("Could not encode PNG image.")),
      type,
    );
  });
}

// Heuristic for modern 64x64 skin UVs:
// Wide arms occupy the extra arm columns; Slim arms leave them transparent.
// Check both arm layouts so a single unusual pixel is less likely to misclassify.
function detectSkinModel(normalizedCanvas) {
  const ctx = normalizedCanvas.getContext("2d", {
    willReadFrequently: true,
  });
  const data = ctx.getImageData(0, 0, 64, 64).data;
  const alphaAt = (x, y) => data[(y * 64 + x) * 4 + 3];

  // All unused slim-arm UV areas marked in the reference image.
  // Each region is [x, y, width, height] in 64x64 skin coordinates.
  const armMarkerRegions = [
    [50, 16, 2, 4],
    [54, 20, 2, 12],
    [50, 32, 2, 4],
    [54, 36, 2, 12],
    [42, 48, 2, 4],
    [58, 48, 2, 4],
    [46, 52, 2, 12],
    [62, 52, 2, 12],
  ];

  // If ANY pixel in these regions has alpha > 0, classify as Wide.
  // Only classify as Slim when every checked pixel is fully transparent.
  for (const [x, y, width, height] of armMarkerRegions) {
    for (let py = y; py < y + height; py++) {
      for (let px = x; px < x + width; px++) {
        if (alphaAt(px, py) > 0) return "wide";
      }
    }
  }
  return "slim";
}
async function processSkinFile(file) {
  if (file.type !== "image/png" && !file.name.toLowerCase().endsWith(".png")) {
    throw new Error(file.name + ": only PNG skin files are supported.");
  }
  const img = await imageFromFile(file);
  const w = img.naturalWidth,
    h = img.naturalHeight;
  if (w !== h || ![64, 128].includes(w)) {
    throw new Error(
      file.name + ": unsupported dimensions. Use 64×64 or 128×128 PNG.",
    );
  }

  // Keep the uploaded skin's original resolution for textures/custom_totem.
  // Every non-transparent pixel is assigned alpha 144; fully transparent pixels stay transparent.
  const skinCanvas = document.createElement("canvas");
  skinCanvas.width = w;
  skinCanvas.height = h;
  const skinCtx = skinCanvas.getContext("2d", {
    willReadFrequently: true,
  });
  skinCtx.drawImage(img, 0, 0);
  const pixels = skinCtx.getImageData(0, 0, w, h);
  for (let i = 3; i < pixels.data.length; i += 4) {
    if (pixels.data[i] > 0) pixels.data[i] = 144;
  }
  skinCtx.putImageData(pixels, 0, 0);
  const textureBlob = await canvasBlob(skinCanvas);

  // Normalize to 64×64 for the existing totem UV mapping.
  const normalized = document.createElement("canvas");
  normalized.width = 64;
  normalized.height = 64;
  const nctx = normalized.getContext("2d");
  nctx.imageSmoothingEnabled = false;
  nctx.drawImage(img, 0, 0, 64, 64);

  const defaultLabel = file.name.replace(/\.png$/i, "");
  const id = safeSkinId(defaultLabel);
  const previewUrl = URL.createObjectURL(textureBlob);
  return {
    id,
    label: defaultLabel,
    defaultLabel,
    fileName: file.name,
    width: w,
    height: h,
    model: detectSkinModel(normalized),
    textureBlob,
    previewUrl,
    normalizedCanvas: normalized,
    isTotem: uploadedSkins.length === 0,
  };
}

async function makeTotemBlob(skin) {
  const out = document.createElement("canvas");
  out.width = 16;
  out.height = 16;
  const ctx = out.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  for (const r of totemRegions) {
    ctx.drawImage(
      skin.normalizedCanvas,
      r.sx,
      r.sy,
      r.sw,
      r.sh,
      r.dx,
      r.dy,
      r.dw,
      r.dh,
    );
  }
  return canvasBlob(out);
}

async function refreshSelectedTotem() {
  const selected = uploadedSkins.find((s) => s.isTotem);
  const result = $("totemResult");
  if (!selected) {
    result.hidden = true;
    return;
  }
  const blob = await makeTotemBlob(selected);
  selected.totemBlob = blob;
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const canvas = $("selectedTotemCanvas");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, 16, 16);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, 0, 0, 16, 16);
    URL.revokeObjectURL(url);
  };
  img.src = url;
  $("selectedTotemName").textContent = selected.label;
  result.hidden = false;
}

function renderSkinList() {
  const list = $("skinList");
  list.replaceChildren();
  $("skinCount").textContent = uploadedSkins.length + " / 16 skins";
  if (!uploadedSkins.length) {
    const empty = document.createElement("div");
    empty.className = "skin-empty";
    empty.textContent = "No skins added yet. Upload a skin to get started.";
    list.append(empty);
    $("totemResult").hidden = true;
    return;
  }

  uploadedSkins.forEach((skin) => {
    const card = document.createElement("div");
    card.className = "skin-card";

    const thumb = document.createElement("img");
    thumb.className = "skin-thumb";
    thumb.src = skin.previewUrl;
    thumb.alt = skin.label + " skin preview";

    const meta = document.createElement("div");
    meta.className = "skin-meta";
    const name = document.createElement("strong");
    name.textContent = skin.label;
    const details = document.createElement("small");
    details.textContent = skin.width + "×" + skin.height + " PNG · " + skin.id;

    const nameLabel = document.createElement("label");
    nameLabel.textContent = "Totem name";
    nameLabel.htmlFor = "skin-name-" + skin.id;
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.id = "skin-name-" + skin.id;
    nameInput.className = "skin-name-input";
    nameInput.value = skin.label;
    nameInput.maxLength = 48;
    nameInput.placeholder = "Enter totem name";
    nameInput.addEventListener("change", async () => {
      const nextLabel = nameInput.value.trim() || skin.defaultLabel;
      skin.label = nextLabel;
      skin.id = safeSkinId(nextLabel, skin);
      renderSkinList();
      await refreshSelectedTotem();
    });
    meta.append(name, details, nameLabel, nameInput);

    const controls = document.createElement("div");
    controls.className = "skin-controls";
    const modelLabel = document.createElement("label");
    modelLabel.textContent = "Skin-type · auto-detected";
    const modelToggle = document.createElement("div");
    modelToggle.className = "model-toggle";
    modelToggle.setAttribute("role", "group");
    modelToggle.setAttribute("aria-label", "Geometry for " + skin.label);
    [
      ["wide", "Wide"],
      ["slim", "Slim"],
    ].forEach(([value, label]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.classList.toggle("active", skin.model === value);
      button.setAttribute(
        "aria-pressed",
        skin.model === value ? "true" : "false",
      );
      button.addEventListener("click", () => {
        skin.model = value;
        modelToggle.querySelectorAll("button").forEach((b) => {
          const active = b.textContent.toLowerCase() === value;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
      });
      modelToggle.append(button);
    });
    controls.append(modelLabel, modelToggle);

    const selectLabel = document.createElement("label");
    selectLabel.className = "skin-totem-select";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "totemSource";
    radio.checked = skin.isTotem;
    radio.addEventListener("change", async () => {
      uploadedSkins.forEach((item) => (item.isTotem = item === skin));
      renderSkinList();
      await refreshSelectedTotem();
    });
    const radioText = document.createElement("span");
    radioText.textContent = "Use for totem.png";
    selectLabel.append(radio, radioText);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-skin";
    remove.textContent = "Remove";
    remove.addEventListener("click", async () => {
      const index = uploadedSkins.indexOf(skin);
      if (index >= 0) {
        URL.revokeObjectURL(skin.previewUrl);
        uploadedSkins.splice(index, 1);
        if (
          !uploadedSkins.some((item) => item.isTotem) &&
          uploadedSkins.length
        ) {
          uploadedSkins[0].isTotem = true;
        }
        renderSkinList();
        await refreshSelectedTotem();
      }
    });

    card.append(thumb, meta, controls, selectLabel, remove);
    list.append(card);
  });
}

async function addSkinFiles(fileList) {
  const files = Array.from(fileList || []);
  const remaining = 16 - uploadedSkins.length;
  if (remaining <= 0) {
    $("skinStatus").textContent = "You can upload a maximum of 16 skins.";
    return;
  }
  const accepted = files.slice(0, remaining);
  const messages = [];
  for (const file of accepted) {
    try {
      const skin = await processSkinFile(file);
      if (!uploadedSkins.some((s) => s.id === skin.id)) {
        uploadedSkins.push(skin);
        if (uploadedSkins.length === 1) skin.isTotem = true;
      } else {
        URL.revokeObjectURL(skin.previewUrl);
        messages.push(
          file.name + ": duplicate skin name; rename the file and try again.",
        );
      }
    } catch (error) {
      messages.push(error.message);
    }
  }
  if (files.length > remaining)
    messages.push(
      "Only the first " + remaining + " file(s) were added; the limit is 16.",
    );
  renderSkinList();
  await refreshSelectedTotem();
  $("skinStatus").textContent = messages.length
    ? messages.join(" ")
    : accepted.length
      ? "Skin upload complete."
      : "";
  $("skinFiles").value = "";
}

$("skinFiles").addEventListener("change", (e) => addSkinFiles(e.target.files));

function buildManifest(description) {
  const skins = uploadedSkins;
  const selected = skins.find((s) => s.isTotem) || skins[0];
  const manifest = {
    format_version: 3,
    header: {
      description: description || "Made with  by Team Nicverse",
      name: "Ultramarine customization pack",
      uuid: uuid(),
      min_engine_version: "1.26.0",
      version: "1.0.0",
    },
    metadata: { authors: ["Team Nicverse"] },
    capabilities: ["pbr"],
    modules: [{ type: "resources", uuid: uuid(), version: "1.0.0" }],
  };
  if (skins.length) {
    manifest.settings = [
      {
        type: "dropdown",
        text: "§tTotem Texture§7 (Only for custom totems in 'Saturated' subpack)§r :",
        name: "um:totem",
        default: selected.id,
        options: skins.map((skin) => ({
          name: skin.id,
          text: skin.label + " (" + skin.model + ")",
        })),
      },
    ];
  }
  return manifest;
}

function buildTotemEntity() {
  const textures = {};
  uploadedSkins.forEach(
    (skin) => (textures[skin.id] = "textures/custom_totem/" + skin.id),
  );
  const entity = {
    format_version: "1.10.0",
    "minecraft:attachable": {
      description: {
        identifier: "minecraft:totem_of_undying",
        min_engine_version: "1.8.0",
        materials: {
          default: "entity_alphatest",
          alpha: "entity_alphablend",
        },
        textures,
        geometry: {
          totem: "geometry.totem_wide",
          totem_slim: "geometry.totem_slim",
        },
        animations: {
          wield_main_hand_first_person:
            "animation.totem.wield_main_hand_first_person",
          wield_off_hand_first_person:
            "animation.totem.wield_off_hand_first_person",
          wield_main_hand_third_person:
            "animation.totem.wield_main_hand_third_person",
          wield_off_hand_third_person:
            "animation.totem.wield_off_hand_third_person",
          wield: "controller.animation.totem.wield",
        },
        scripts: { animate: ["wield"] },
        render_controllers: ["controller.render.totem"],
      },
    },
  };
  return entity;
}

function buildTotemRenderController() {
  const selected = uploadedSkins.find((s) => s.isTotem) || uploadedSkins[0];
  const geometryExpr = uploadedSkins
    .slice(0, -1)
    .reduceRight(
      (expr, skin) =>
        "q.is_pack_setting_selected('um:totem','" +
        skin.id +
        "')? geometry." +
        (skin.model === "slim" ? "totem_slim" : "totem") +
        " : " +
        expr,
      "geometry." +
        (uploadedSkins[uploadedSkins.length - 1]?.model === "slim"
          ? "totem_slim"
          : "totem"),
    );
  const textureExpr = uploadedSkins
    .slice(0, -1)
    .reduceRight(
      (expr, skin) =>
        "q.is_pack_setting_selected('um:totem','" +
        skin.id +
        "')? Texture." +
        skin.id +
        " : " +
        expr,
      "Texture." + uploadedSkins[uploadedSkins.length - 1]?.id,
    );
  return {
    format_version: "1.10.0",
    render_controllers: {
      "controller.render.totem": {
        geometry: geometryExpr,
        materials: [
          {
            "*": "q.is_pack_setting_selected('um:armor', 'totem')? material.alpha : material.default",
          },
        ],
        textures: [textureExpr],
      },
    },
  };
}

async function generatePack() {
  const status = $("status");
  status.style.color = "#7ee0c0";
  try {
    if (typeof JSZip === "undefined")
      throw new Error(
        "The ZIP library could not load. Check your internet connection and try again.",
      );
    const zip = new JSZip();
    const manifest = buildManifest($("description").value.trim());
    zip.file("manifest.json", JSON.stringify(manifest, null, 2));
    zip.file(
      "ui/global variables.json",
      JSON.stringify(getVariables(), null, 2),
    );
    zip.file("pack_icon.png", await loadPackIcon());

    // Optional custom armor stand skins are merged into this same resource pack.
    await window.addArmorStandFiles(zip);

    if (uploadedSkins.length) {
      const selected = uploadedSkins.find((s) => s.isTotem) || uploadedSkins[0];
      const totemBlob = selected.totemBlob || (await makeTotemBlob(selected));
      zip.file("textures/items/totem.png", totemBlob);
      uploadedSkins.forEach((skin) => {
        zip.file("textures/custom_totem/" + skin.id + ".png", skin.textureBlob);
      });
      zip.file(
        "attachables/totem.entity.json",
        JSON.stringify(buildTotemEntity(), null, 2),
      );
      zip.file(
        "render_controllers/totem.render_controller.json",
        JSON.stringify(buildTotemRenderController(), null, 2),
      );
    }

    const blob = await zip.generateAsync({
      type: "blob",
      compression: "DEFLATE",
      compressionOptions: { level: 6 },
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Ultramarine-Customization-pack.mcpack";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    status.textContent = "Your .mcpack has been generated and downloaded.";
  } catch (e) {
    status.textContent = e.message || "Could not generate the pack.";
    status.style.color = "#ff9b9b";
  }
}

$("generate").addEventListener("click", generatePack);
