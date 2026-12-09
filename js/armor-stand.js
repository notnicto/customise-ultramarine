(function () {
  const ENTITY_TEMPLATE =
    '{\n  "format_version": "1.10.0",\n  "minecraft:client_entity": {\n    "description": {\n      "identifier": "minecraft:armor_stand",\n      "min_engine_version": "1.8.0",\n      "materials": {\n        "default": "armor_stand"\n      },\n      "textures": {\n        "default": "textures/entity/armor_stand",\n        "anime_gojo": "textures/entity/armor_stand/anime/gojo",\n        "anime_gojo_glow": "textures/entity/armor_stand/anime/gojo_glow",\n        "anime_goku": "textures/entity/armor_stand/anime/goku",\n        "anime_goku_glow": "textures/entity/armor_stand/anime/goku",\n        "anime_luffy": "textures/entity/armor_stand/anime/luffy",\n        "anime_luffy_glow": "textures/entity/armor_stand/anime/luffy_glow",\n        "anime_madara": "textures/entity/armor_stand/anime/madara",\n        "anime_madara_glow": "textures/entity/armor_stand/anime/madara_glow",\n        "anime_naruto": "textures/entity/armor_stand/anime/naruto",\n        "anime_naruto_glow": "textures/entity/armor_stand/anime/naruto_glow",\n        "anime_sukuna": "textures/entity/armor_stand/anime/sukuna",\n        "anime_sukuna_glow": "textures/entity/armor_stand/anime/sukuna_glow",\n        "anime_vegeta": "textures/entity/armor_stand/anime/vegeta",\n        "anime_vegeta_glow": "textures/entity/armor_stand/anime/vegeta_glow",\n        "anime_zoro": "textures/entity/armor_stand/anime/zoro",\n        "anime_zoro_glow": "textures/entity/armor_stand/anime/zoro_glow",\n        "character_alex": "textures/entity/armor_stand/character/alex",\n        "character_chad": "textures/entity/armor_stand/character/chad",\n        "character_duolingo": "textures/entity/armor_stand/character/duolingo",\n        "character_dummy": "textures/entity/armor_stand/character/dummy",\n        "character_entity_303": "textures/entity/armor_stand/character/entity_303",\n        "character_entity_303_glow": "textures/entity/armor_stand/character/entity_303_glow",\n        "character_habibi": "textures/entity/armor_stand/character/habibi",\n        "character_herobrine": "textures/entity/armor_stand/character/herobrine",\n        "character_herobrine_glow": "textures/entity/armor_stand/character/herobrine_glow",\n        "character_jack_black": "textures/entity/armor_stand/character/jack_black",\n        "character_noob": "textures/entity/armor_stand/character/noob",\n        "character_notch": "textures/entity/armor_stand/character/notch",\n        "character_old_alex": "textures/entity/armor_stand/character/old_alex",\n        "character_old_steve": "textures/entity/armor_stand/character/old_steve",\n        "character_pizza": "textures/entity/armor_stand/character/pizza",\n        "character_santa": "textures/entity/armor_stand/character/santa",\n        "character_steve": "textures/entity/armor_stand/character/steve",\n        "character_the": "textures/entity/armor_stand/character/the",\n        "character_the_glow": "textures/entity/armor_stand/character/the_glow",\n        "none": "textures/entity/llama/decor/decor_none",\n        "special_alexxander": "textures/entity/armor_stand/special/alexxander",\n        "special_alexxander_glow": "textures/entity/armor_stand/special/alexxander_glow",\n        "special_darkshadow": "textures/entity/armor_stand/special/darkshadow",\n        "special_darkshadow_glow": "textures/entity/armor_stand/special/darkshadow_glow",\n        "special_keshew": "textures/entity/armor_stand/special/keshew",\n        "special_keshew_glow": "textures/entity/armor_stand/special/keshew_glow",\n        "special_kuymc12": "textures/entity/armor_stand/special/kuymc12",\n        "special_kuymc12_glow": "textures/entity/armor_stand/special/kuymc12_glow",\n        "special_nic": "textures/entity/armor_stand/special/nic",\n        "special_nic_glow": "textures/entity/armor_stand/special/nic_glow",\n        "special_nx703": "textures/entity/armor_stand/special/nx703",\n        "special_nx703_glow": "textures/entity/armor_stand/special/nx703_glow",\n        "special_saif": "textures/entity/armor_stand/special/saif",\n        "special_saif_glow": "textures/entity/armor_stand/special/saif_glow",\n        "special_sed": "textures/entity/armor_stand/special/sed",\n        "wood_acacia": "textures/entity/armor_stand/wood/acacia",\n        "wood_bamboo": "textures/entity/armor_stand/wood/bamboo",\n        "wood_birch": "textures/entity/armor_stand/wood/birch",\n        "wood_cherry": "textures/entity/armor_stand/wood/cherry",\n        "wood_crimson": "textures/entity/armor_stand/wood/crimson",\n        "wood_dark_oak": "textures/entity/armor_stand/wood/dark_oak",\n        "wood_jungle": "textures/entity/armor_stand/wood/jungle",\n        "wood_mangrove": "textures/entity/armor_stand/wood/mangrove",\n        "wood_oak": "textures/entity/armor_stand/wood/oak",\n        "wood_pale_oak": "textures/entity/armor_stand/wood/pale_oak",\n        "wood_spruce": "textures/entity/armor_stand/wood/spruce",\n        "wood_warped": "textures/entity/armor_stand/wood/warped",\n        "youtuber_camman18": "textures/entity/armor_stand/youtuber/camman18",\n        "youtuber_captain_sparklez": "textures/entity/armor_stand/youtuber/captain_sparklez",\n        "youtuber_clownpierce": "textures/entity/armor_stand/youtuber/clownpierce",\n        "youtuber_dantdm": "textures/entity/armor_stand/youtuber/dantdm",\n        "youtuber_dream": "textures/entity/armor_stand/youtuber/dream",\n        "youtuber_grian": "textures/entity/armor_stand/youtuber/grian",\n        "youtuber_mumbo_jumbo": "textures/entity/armor_stand/youtuber/mumbo_jumbo",\n        "youtuber_pewdiepie": "textures/entity/armor_stand/youtuber/pewdiepie",\n        "youtuber_philza": "textures/entity/armor_stand/youtuber/philza",\n        "youtuber_sb": "textures/entity/armor_stand/youtuber/sb737",\n        "youtuber_stampy_longhead": "textures/entity/armor_stand/youtuber/stampy_longhead",\n        "youtuber_technoblade": "textures/entity/armor_stand/youtuber/technoblade",\n        "youtuber_tommyinnit": "textures/entity/armor_stand/youtuber/tommyinnit",\n        "youtuber_wifies": "textures/entity/armor_stand/youtuber/wifies"\n      },\n      "animations": {\n        "default_pose": "animation.armor_stand.default_pose",\n        "no_pose": "animation.armor_stand.no_pose",\n        "solemn_pose": "animation.armor_stand.solemn_pose",\n        "athena_pose": "animation.armor_stand.athena_pose",\n        "brandish_pose": "animation.armor_stand.brandish_pose",\n        "honor_pose": "animation.armor_stand.honor_pose",\n        "entertain_pose": "animation.armor_stand.entertain_pose",\n        "salute_pose": "animation.armor_stand.salute_pose",\n        "riposte_pose": "animation.armor_stand.riposte_pose",\n        "zombie_pose": "animation.armor_stand.zombie_pose",\n        "cancan_a_pose": "animation.armor_stand.cancan_a_pose",\n        "cancan_b_pose": "animation.armor_stand.cancan_b_pose",\n        "hero_pose": "animation.armor_stand.hero_pose",\n        "wiggle": "animation.armor_stand.wiggle",\n        "controller.pose": "controller.animation.armor_stand.pose",\n        "controller.wiggling": "controller.animation.armor_stand.wiggle",\n        "holding_heavy_core": "animation.armor_stand.holding_heavy_core",\n        "controller.holding_heavy_core": "controller.animation.armor_stand.holding_heavy_core"\n      },\n      "scripts": {\n        "initialize": [\n          "variable.armor_stand.pose_index = 0;",\n          "variable.armor_stand.hurt_time = 0;"\n        ],\n        "animate": [\n          "controller.pose",\n          "controller.wiggling",\n          "controller.holding_heavy_core"\n        ]\n      },\n      "geometry": {\n        "default": "geometry.armor_stand",\n        "wide": "geometry.humanoid.custom",\n        "slim": "geometry.armor_stand.slim"\n      },\n      "render_controllers": [\n        "controller.render.armor_stand",\n        "controller.render.armor_stand_glow",\n        "controller.render.armor_stand_overlay"\n      ],\n      "enable_attachables": true\n    }\n  }\n}';
  const RENDER_TEMPLATE =
    "{\n  \"format_version\": \"1.8.0\",\n  \"render_controllers\": {\n    \"controller.render.armor_stand\": {\n      \"geometry\": \"query.is_name_any('§a§6§c§r', '§4§8§3§5§r', '§4§5§c§3§r', '§c§a§3§r', '§2§a§9§r', '§3§9§6§c§r', '§6§a§3§r', '§5§6§9§f§r', '§a§2§c§6§r', '§9§7§3§r', '§7§6§5§a§r', '§5§c§r', '§4§5§c§f§r') ? Geometry.slim : query.is_name_any('§6§f§3§9§r', '§c§6§a§f§r', '§a§2§c§6§r', '§f§7§h§r', '§c§6§a§f§r', '§8§7§9§r', '§c§5§6§r', '§4§5§3§9§r', '§8§4§0§5§r', '§8§7§0§6§r', '§c§6§3§r', '§5§f§9§r', '§c§6§f§a§r', '§a§2§f§3§r', '§f§6§9§r', '§6§a§3§9§r', '§5§a§6§4§r', '§c§6§f§3§r', '§2§a§6§3§r', '§6§a§c§9§r', '§c§5§3§a§r', '§5§a§9§6§r', '§a§5§r', '§8§7§f§r', '§6§c§3§r', '§6§a§3§r', '§7§5§9§3§r', '§f§7§c§5§r', '§f§4§3§5§r', '§a§6§f§r', '§c§f§6§a§r', '§9§6§3§r', '§5§6§3§9§r', '§8§7§3§r', '§f§5§a§r', '§a§6§3§r', '§4§5§3§9§r', '§4§f§r', '§c§6§a§3§r', '§f§6§c§3§r', '§5§3§a§9§r', '§f§7§3§r', '§1§5§r') ? Geometry.wide : Geometry.default\",\n      \"materials\": [\n        {\n          \"*\": \"Material.default\"\n        }\n      ],\n      \"textures\": [\n        \"query.is_name_any('§c§a§3§r') ? Texture.anime_gojo : query.is_name_any('§f§6§9§r') ? Texture.anime_goku : query.is_name_any('§6§a§3§r') ? Texture.anime_luffy : query.is_name_any('§5§6§9§f§r') ? Texture.anime_madara : query.is_name_any('§a§2§c§6§r') ? Texture.anime_naruto : query.is_name_any('§4§5§c§f§r') ? Texture.anime_sukuna : query.is_name_any('§f§6§c§3§r') ? Texture.anime_vegeta : query.is_name_any('§1§5§r') ? Texture.anime_zoro : query.is_name_any('§a§6§c§r') ? Texture.character_alex : query.is_name_any('§8§7§9§r') ? Texture.character_chad : query.is_name_any('§c§6§f§a§r') ? Texture.character_dummy : query.is_name_any('§a§2§f§3§r') ? Texture.character_duolingo : query.is_name_any('§4§5§c§3§r') ? Texture.character_entity_303 : query.is_name_any('§6§a§3§9§r') ? Texture.character_habibi : query.is_name_any('§5§a§6§4§r') ? Texture.character_herobrine : query.is_name_any('§c§6§f§3§r') ? Texture.character_jack_black : query.is_name_any('§8§7§f§r') ? Texture.character_noob : query.is_name_any('§6§c§3§r') ? Texture.character_notch : query.is_name_any('§7§6§5§a§r') ? Texture.character_old_alex : query.is_name_any('§7§5§9§3§r') ? Texture.character_old_steve : query.is_name_any('§c§f§6§a§r') ? Texture.character_santa : query.is_name_any('§a§6§3§r') ? Texture.character_steve : query.is_name_any('§4§f§r') ? Texture.character_the : query.is_name_any('§8§7§0§r') ? Texture.none : query.is_name_any('§c§6§a§f§r') ? Texture.special_alexxander : query.is_name_any('§8§4§0§5§r') ? Texture.special_darkshadow : query.is_name_any('§6§a§c§9§r') ? Texture.special_keshew : query.is_name_any('§3§9§6§c§r') ? Texture.special_kuymc12 : query.is_name_any('§a§5§r') ? Texture.special_nic : query.is_name_any('§9§7§3§r') ? Texture.special_nx703 : query.is_name_any('§a§6§f§r') ? Texture.special_saif : query.is_name_any('§5§c§r') ? Texture.special_sed : query.is_name_any('§6§f§3§9§r') ? Texture.wood_acacia : query.is_name_any('§a§2§c§6§r') ? Texture.wood_bamboo : query.is_name_any('§f§7§h§r') ? Texture.wood_birch : query.is_name_any('§c§5§6§r') ? Texture.wood_cherry : query.is_name_any('§4§5§3§9§r') ? Texture.wood_crimson : query.is_name_any('§8§7§0§6§r') ? Texture.wood_dark_oak : query.is_name_any('§2§a§6§3§r') ? Texture.wood_jungle : query.is_name_any('§c§5§3§a§r') ? Texture.wood_mangrove : query.is_name_any('§6§a§3§r') ? Texture.wood_oak : query.is_name_any('§f§7§c§5§r') ? Texture.wood_pale_oak : query.is_name_any('§8§7§3§r') ? Texture.wood_spruce : query.is_name_any('§5§3§a§9§r') ? Texture.wood_warped : query.is_name_any('§c§6§a§f§r') ? Texture.youtuber_camman18 : query.is_name_any('§5§6§3§9§r') ? Texture.youtuber_captain_sparklez : query.is_name_any('§4§8§3§5§r') ? Texture.youtuber_clownpierce : query.is_name_any('§c§6§3§r') ? Texture.youtuber_dantdm : query.is_name_any('§5§f§9§r') ? Texture.youtuber_dream : query.is_name_any('§2§a§9§r') ? Texture.youtuber_grian : query.is_name_any('§5§a§9§6§r') ? Texture.youtuber_mumbo_jumbo : query.is_name_any('§f§4§3§5§r') ? Texture.youtuber_pewdiepie : query.is_name_any('§f§5§a§r') ? Texture.youtuber_stampy_longhead : query.is_name_any('§4§5§3§9§r') ? Texture.youtuber_technoblade : query.is_name_any('§c§6§a§3§r') ? Texture.youtuber_tommyinnit : query.is_name_any('§f§7§3§r') ? Texture.youtuber_wifies : Texture.default\"\n      ]\n    },\n    \"controller.render.armor_stand_glow\": {\n      \"geometry\": \"query.is_name_any('§4§5§c§3§r', '§c§a§3§r', '§3§9§6§c§r', '§6§a§3§r', '§5§6§9§f§r', '§a§2§c§6§r', '§9§7§3§r', '§4§5§c§f§r') ? Geometry.slim : query.is_name_any('§c§6§a§f§r', '§8§4§0§5§r', '§f§6§9§r', '§5§a§6§4§r', '§6§a§c§9§r', '§a§5§r', '§a§6§f§r', '§4§f§r', '§f§6§c§3§r', '§1§5§r') ? Geometry.wide : Geometry.default\",\n      \"materials\": [\n        {\n          \"*\": \"Material.default\"\n        }\n      ],\n      \"textures\": [\n        \"query.is_name_any('§c§a§3§r') ? Texture.anime_gojo_glow : query.is_name_any('§f§6§9§r') ? Texture.anime_goku_glow : query.is_name_any('§6§a§3§r') ? Texture.anime_luffy_glow : query.is_name_any('§5§6§9§f§r') ? Texture.anime_madara_glow : query.is_name_any('§a§2§c§6§r') ? Texture.anime_naruto_glow : query.is_name_any('§4§5§c§f§r') ? Texture.anime_sukuna_glow : query.is_name_any('§f§6§c§3§r') ? Texture.anime_vegeta_glow : query.is_name_any('§1§5§r') ? Texture.anime_zoro_glow : query.is_name_any('§4§5§c§3§r') ? Texture.character_entity_303_glow : query.is_name_any('§5§a§6§4§r') ? Texture.character_herobrine_glow : query.is_name_any('§4§f§r') ? Texture.character_the_glow : query.is_name_any('§c§6§a§f§r') ? Texture.special_alexxander_glow : query.is_name_any('§8§4§0§5§r') ? Texture.special_darkshadow_glow : query.is_name_any('§6§a§c§9§r') ? Texture.special_keshew_glow : query.is_name_any('§3§9§6§c§r') ? Texture.special_kuymc12_glow : query.is_name_any('§a§5§r') ? Texture.special_nic_glow : query.is_name_any('§9§7§3§r') ? Texture.special_nx703_glow : query.is_name_any('§a§6§f§r') ? Texture.special_saif_glow : Texture.none\"\n      ],\n      \"ignore_lighting\": true,\n      \"light_color_multiplier\": 2\n    },\n    \"controller.render.armor_stand_overlay\": {\n      \"geometry\": \"Geometry.default\",\n      \"materials\": [\n        {\n          \"*\": \"Material.default\"\n        }\n      ],\n      \"textures\": [\"Texture.none\"]\n    }\n  }\n}\n";
  const MARKERS = [
    [54, 20],
    [54, 21],
    [54, 22],
    [54, 23],
    [54, 24],
    [54, 25],
    [54, 26],
    [54, 27],
  ];
  const skinsRoot = document.getElementById("armorSkins");
  let skins = [],
    nextId = 1;
  const $ = (id) => document.getElementById(id);
  function status(msg, type = "") {
    const el = $("armorStatus");
    el.textContent = msg;
    el.className = "status show " + type;
  }
  function clearStatus() {
    $("armorStatus").className = "status";
    $("armorStatus").textContent = "";
  }
  function slug(s) {
    return (
      s
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "") || "custom_skin"
    );
  }
  function aliases(name, key) {
    return [
      ...new Set([
        key,
        name.trim(),
        name.trim().replace(/_/g, " "),
        name.trim().replace(/\b\w/g, (c) => c.toUpperCase()),
        name.trim().toUpperCase(),
      ]),
    ].filter(Boolean);
  }
  function molangNames(names) {
    return names
      .map((n) => "'" + n.replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "'")
      .join(", ");
  }
  function makeCard() {
    const id = nextId++,
      card = document.createElement("div");
    card.className = "armor-skin-card";
    card.dataset.id = id;
    card.innerHTML = `
<div class="skin-head"><strong>Custom skin <span class="skin-number"></span></strong><button type="button" class="remove">Remove skin</button></div>
<div class="field"><label>Skin name <span class="required">Required</span></label><input type="text" class="skin-name" maxlength="48" placeholder="e.g. My Custom Stand"></div>
<div class="field geometry-field"><label>Skin-type</label><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
 <select class="geometry-mode" style="background:#080f1d;border:1px solid #344866;border-radius:9px;padding:10px 12px;color:#edf3ff;font:inherit">
  <option value="auto">Auto detect</option><option value="wide">Force wide</option><option value="slim">Force slim</option>
 </select><span class="geometry-result pill">Waiting for base skin</span>
</div><div class="hint">Auto detection checks both uploaded PNGs. You can override the result manually.</div></div>
<div class="upload-grid">
 <div class="upload"><div class="upload-title">Skin (Without glowing part) <span class="required">Required</span></div><input type="file" class="base-file" accept="image/png"><div class="preview base-preview"><span class="hint">Texture preview</span></div><div class="hint base-info">No image selected</div></div>
 <div class="upload"><div class="upload-title">Glowing skin part <span class="optional">Optional</span></div><input type="file" class="glow-file" accept="image/png"><div class="preview glow-preview"><span class="hint">Texture preview</span></div><div class="hint glow-info">No image selected</div></div>
</div>`;
    skinsRoot.appendChild(card);
    const item = {
      id,
      card,
      name: null,
      base: null,
      glow: null,
      wide: false,
      geometryMode: "auto",
    };
    skins.push(item);
    card.querySelector(".remove").addEventListener("click", () => {
      skins = skins.filter((x) => x.id !== id);
      card.remove();
      refreshCount();
      clearStatus();
    });
    card
      .querySelector(".base-file")
      .addEventListener("change", (e) =>
        loadImage(item, "base", e.target.files[0]),
      );
    card
      .querySelector(".glow-file")
      .addEventListener("change", (e) =>
        loadImage(item, "glow", e.target.files[0]),
      );
    card
      .querySelector(".skin-name")
      .addEventListener("input", () => clearStatus());
    card.querySelector(".geometry-mode").addEventListener("change", (e) => {
      item.geometryMode = e.target.value;
      updateGeometryLabel(item);
      clearStatus();
    });
    refreshCount();
    return item;
  }
  function refreshCount() {
    [...skinsRoot.querySelectorAll(".armor-skin-card")].forEach(
      (c, i) => (c.querySelector(".skin-number").textContent = i + 1),
    );
    $("armorCount").textContent =
      skins.length + " " + (skins.length === 1 ? "skin" : "skins");
  }
  function loadImage(item, kind, file) {
    item[kind] = null;
    clearStatus();
    const p = item.card.querySelector("." + kind + "-preview"),
      info = item.card.querySelector("." + kind + "-info");
    if (!file) {
      p.innerHTML = '<span class="hint">Texture preview</span>';
      info.textContent = "No image selected";
      return;
    }
    if (
      file.type !== "image/png" &&
      !file.name.toLowerCase().endsWith(".png")
    ) {
      info.textContent = "Please select a PNG file.";
      return;
    }
    const url = URL.createObjectURL(file),
      img = new Image();
    img.onload = () => {
      if (img.width !== img.height || ![64, 128].includes(img.width)) {
        URL.revokeObjectURL(url);
        info.textContent = "Must be exactly 64×64 or 128×128.";
        return;
      }
      item[kind] = { file, img, width: img.width, height: img.height };
      p.innerHTML = "";
      const preview = new Image();
      preview.src = url;
      preview.alt = kind + " texture preview";
      p.appendChild(preview);
      info.textContent = img.width + "×" + img.height + " PNG · " + file.name;
      updateGeometryLabel(item);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      info.textContent = "Could not read this image.";
    };
    img.src = url;
  }
  function detectWide(entry) {
    const c = document.createElement("canvas");
    c.width = entry.width;
    c.height = entry.height;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(entry.img, 0, 0);
    const data = ctx.getImageData(0, 0, entry.width, entry.height).data,
      scale = entry.width / 64;
    return MARKERS.some(
      ([x, y]) =>
        data[
          (Math.floor(y * scale) * entry.width + Math.floor(x * scale)) * 4 + 3
        ] > 0,
    );
  }
  function detectedWide(item) {
    return (
      !!(item.base && detectWide(item.base)) ||
      !!(item.glow && detectWide(item.glow))
    );
  }
  function effectiveGeometry(item) {
    if (item.geometryMode === "wide") return "wide";
    if (item.geometryMode === "slim") return "slim";
    return detectedWide(item) ? "wide" : "slim";
  }
  function updateGeometryLabel(item) {
    const label = item.card.querySelector(".geometry-result");
    if (!item.base) {
      label.textContent = "Waiting for base skin";
      return;
    }
    const detected = detectedWide(item) ? "Wide" : "Slim";
    label.textContent =
      item.geometryMode === "auto"
        ? "Auto: " + detected
        : "Manual: " + (item.geometryMode === "wide" ? "Wide" : "Slim");
  }
  function validate() {
    if (!skins.length) throw Error("Add at least one custom skin.");
    const seen = new Set();
    for (let i = 0; i < skins.length; i++) {
      const s = skins[i],
        name = s.card.querySelector(".skin-name").value.trim();
      if (!name) throw Error(`Skin ${i + 1}: enter a name.`);
      if (!s.base)
        throw Error(`Skin "${name}": a valid non-glowing PNG is required.`);
      if (s.glow && s.glow.width !== s.base.width)
        throw Error(
          `Skin "${name}": glowing and non-glowing PNG dimensions must match.`,
        );
      const key = slug(name);
      if (seen.has(key))
        throw Error(
          `Duplicate skin name after filename cleanup: "${name}". Use unique names.`,
        );
      seen.add(key);
      if (key === "default" || key === "none")
        throw Error(
          `"${name}" creates a reserved texture key. Choose another name.`,
        );
      s.name = name;
      s.key = key;
      s.aliases = aliases(name, key);
      s.detectedWide = detectedWide(s);
      s.wide = effectiveGeometry(s) === "wide";
    }
  }
  function deepClone(v) {
    return JSON.parse(JSON.stringify(v));
  }
  function appendNamesToGeometry(expression, geometry, names) {
    const pattern = new RegExp(
      "(query\\.is_name_any\\()([^)]*)(\\))(\\s*\\?\\s*Geometry\\." +
        geometry +
        ")",
    );
    if (!pattern.test(expression))
      throw Error(
        "Could not find the existing Geometry." +
          geometry +
          " name list in the render controller.",
      );
    return expression.replace(
      pattern,
      (full, start, args, end, suffix) =>
        start + args + ", " + molangNames(names) + end + suffix,
    );
  }
  function buildJson() {
    const entity = deepClone(
        typeof ENTITY_TEMPLATE === "string"
          ? JSON.parse(ENTITY_TEMPLATE)
          : ENTITY_TEMPLATE,
      ),
      render = deepClone(
        typeof RENDER_TEMPLATE === "string"
          ? JSON.parse(RENDER_TEMPLATE)
          : RENDER_TEMPLATE,
      );
    const desc = entity["minecraft:client_entity"].description;
    const normal = render.render_controllers["controller.render.armor_stand"];
    const glow =
      render.render_controllers["controller.render.armor_stand_glow"];
    for (const s of skins) {
      const texKey = "custom_" + s.key;
      const texPath = "textures/entity/armor_stand/special/" + texKey;
      desc.textures[texKey] = texPath;
      const cond = "query.is_name_any(" + molangNames(s.aliases) + ")";
      normal.textures[0] =
        cond + " ? Texture." + texKey + " : " + normal.textures[0];
      const geometry = s.wide ? "wide" : "slim";
      normal.geometry = appendNamesToGeometry(
        normal.geometry,
        geometry,
        s.aliases,
      );
      if (s.glow) {
        glow.geometry = appendNamesToGeometry(
          glow.geometry,
          geometry,
          s.aliases,
        );
        const glowKey = texKey + "_glow";
        desc.textures[glowKey] = texPath + "_glow";
        glow.textures[0] =
          cond + " ? Texture." + glowKey + " : " + glow.textures[0];
      }
    }
    return { entity, render };
  }

  async function addArmorStandFiles(zip) {
    if (!skins.length) return;
    validate();
    const { entity, render } = buildJson();
    // Include the shared glow_mers texture whenever armor-stand skins are enabled.
    zip.file("textures/entity/armor_stand/special/glow_mers.png", "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAAZdEVYdFNvZnR3YXJlAFBhaW50Lk5FVCA1LjEuMTITAUd0AAAAuGVYSWZJSSoACAAAAAUAGgEFAAEAAABKAAAAGwEFAAEAAABSAAAAKAEDAAEAAAACAAAAMQECABEAAABaAAAAaYcEAAEAAABsAAAAAAAAAGAAAAABAAAAYAAAAAEAAABQYWludC5ORVQgNS4xLjEyAAADAACQBwAEAAAAMDIzMAGgAwABAAAAAQAAAAWgBAABAAAAlgAAAAAAAAACAAEAAgAEAAAAUjk4AAIABwAEAAAAMDEwMAAAAADZp5qVybcLXwAAAAxJREFUGFdjYOD6DwABFwEKnQ1zkQAAAABJRU5ErkJggg==", { base64: true });
    zip.file("entity/armor_stand.entity.json", JSON.stringify(entity, null, 2));
    zip.file(
      "render_controllers/armor_stand.render_controllers.json",
      JSON.stringify(render, null, 2),
    );
    for (const s of skins) {
      const dir = "textures/entity/armor_stand/special/";
      const baseName = "custom_" + s.key;
      // Include each uploaded base texture in textures/entity/armor_stand/special/.
      zip.file(dir + baseName + ".png", s.base.file);
      if (s.glow) {
        const glowName = baseName + "_glow";
        zip.file(dir + glowName + ".png", s.glow.file);
        zip.file(
          dir + glowName + ".texture_set.json",
          JSON.stringify(
            {
              format_version: "1.21.30",
              "minecraft:texture_set": {
                color: glowName,
                metalness_emissive_roughness_subsurface: "glow_mers",
              },
            },
            null,
            2,
          ),
        );
      }
    }
  }
  $("armorAddBtn").addEventListener("click", () => {
    makeCard();
    clearStatus();
  });
  $("armorResetBtn").addEventListener("click", () => {
    skins = [];
    skinsRoot.innerHTML = "";
    refreshCount();
    clearStatus();
  });

  window.addArmorStandFiles = addArmorStandFiles;
})();
