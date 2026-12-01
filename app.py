"""Auto3D Showroom — Gerador HTML autónomo + Servidor Python (padrão Dynamic Kinematrix)."""

from __future__ import annotations

import argparse
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import mimetypes
from pathlib import Path
import re
import sqlite3
import sys
from urllib.parse import parse_qs, quote, unquote, urlparse
import webbrowser

from database.seed_db import DB_PATH, get_cars_catalog, init_db
from showroom_modules import (
    AUTOPSY_3D_JS,
    AUTOPSY_SVG_JS,
    CAR_BUILDER_JS,
    CAR_DESIGN_DNA_JS,
    MESH_KIT_JS,
    SHOWROOM_APP_JS,
)
from showroom_realism import REALISM_AND_TEXTURES_JS, SHOWROOM_CSS, STUDIO_AND_GARAGE_JS

BASE_DIR = Path(__file__).resolve().parent
VENDOR_THREE_DIR = BASE_DIR / "vendor" / "three"
MODELS_DIR = BASE_DIR / "models"
MODEL_ALLOWED_EXTS = {".glb", ".gltf", ".bin", ".png", ".jpg", ".jpeg", ".webp", ".ktx2"}

STYLE_TEMPLATES: dict[str, dict] = {
    "hypercar_aero": {
        "length": 4.70,
        "width": 2.00,
        "height": 1.16,
        "front_overhang": 1.00,
        "rear_overhang": 1.00,
        "ground_clearance": 0.09,
        "nose_height": 0.42,
        "hood_height": 0.67,
        "beltline_height": 0.79,
        "cabin_start": 0.60,
        "cabin_end": 0.25,
        "cabin_width_ratio": 0.68,
        "rear_deck_height": 0.82,
        "wheel_radius": 0.34,
        "wheel_width": 0.31,
        "spoke_style": "twin_5",
        "spoiler_type": "active_wing",
        "headlight_style": "sleek_led",
        "taillight_style": "bar_futuristic",
        "grille_style": "splitter_wide",
        "exhaust_style": "center_dual",
        "intake_style": "side_channel",
        "roof_type": "teardrop",
        "door_type": "scissor",
    },
    "wedge_supercar": {
        "length": 4.48,
        "width": 1.96,
        "height": 1.17,
        "front_overhang": 0.96,
        "rear_overhang": 0.95,
        "ground_clearance": 0.10,
        "nose_height": 0.42,
        "hood_height": 0.66,
        "beltline_height": 0.79,
        "cabin_start": 0.60,
        "cabin_end": 0.25,
        "cabin_width_ratio": 0.72,
        "rear_deck_height": 0.82,
        "wheel_radius": 0.34,
        "wheel_width": 0.30,
        "spoke_style": "5_spoke_star",
        "spoiler_type": "gt_wing",
        "headlight_style": "hex_aggro",
        "taillight_style": "quad_round",
        "grille_style": "splitter_wide",
        "exhaust_style": "quad_round",
        "intake_style": "side_channel",
        "roof_type": "coupe",
        "door_type": "scissor",
    },
    "porsche_gt": {
        "length": 4.55,
        "width": 1.90,
        "height": 1.30,
        "front_overhang": 0.97,
        "rear_overhang": 1.11,
        "ground_clearance": 0.11,
        "nose_height": 0.48,
        "hood_height": 0.71,
        "beltline_height": 0.84,
        "cabin_start": 0.55,
        "cabin_end": 0.21,
        "cabin_width_ratio": 0.74,
        "rear_deck_height": 0.84,
        "wheel_radius": 0.34,
        "wheel_width": 0.29,
        "spoke_style": "multi_mesh",
        "spoiler_type": "swan_neck",
        "headlight_style": "quad_led",
        "taillight_style": "bar_futuristic",
        "grille_style": "splitter_wide",
        "exhaust_style": "center_dual",
        "intake_style": "side_channel",
        "roof_type": "coupe",
        "door_type": "standard",
    },
    "front_gt": {
        "length": 4.55,
        "width": 1.90,
        "height": 1.26,
        "front_overhang": 0.97,
        "rear_overhang": 0.96,
        "ground_clearance": 0.11,
        "nose_height": 0.46,
        "hood_height": 0.72,
        "beltline_height": 0.85,
        "cabin_start": 0.46,
        "cabin_end": 0.20,
        "cabin_width_ratio": 0.74,
        "rear_deck_height": 0.87,
        "wheel_radius": 0.33,
        "wheel_width": 0.28,
        "spoke_style": "5_spoke_star",
        "spoiler_type": "lip",
        "headlight_style": "sleek_led",
        "taillight_style": "quad_round",
        "grille_style": "intercooler",
        "exhaust_style": "quad_round",
        "intake_style": "hood_vents",
        "roof_type": "fastback",
        "door_type": "standard",
    },
    "muscle_coupe": {
        "length": 4.85,
        "width": 1.94,
        "height": 1.37,
        "front_overhang": 1.02,
        "rear_overhang": 1.04,
        "ground_clearance": 0.13,
        "nose_height": 0.58,
        "hood_height": 0.86,
        "beltline_height": 0.98,
        "cabin_start": 0.46,
        "cabin_end": 0.19,
        "cabin_width_ratio": 0.77,
        "rear_deck_height": 0.99,
        "wheel_radius": 0.34,
        "wheel_width": 0.29,
        "spoke_style": "deep_dish",
        "spoiler_type": "ducktail",
        "headlight_style": "quad_halo",
        "taillight_style": "triple_bars",
        "grille_style": "muscle_inset",
        "exhaust_style": "quad_round",
        "intake_style": "hood_scoop",
        "roof_type": "fastback",
        "door_type": "standard",
    },
    "jdm_coupe": {
        "length": 4.60,
        "width": 1.84,
        "height": 1.36,
        "front_overhang": 0.95,
        "rear_overhang": 0.98,
        "ground_clearance": 0.12,
        "nose_height": 0.53,
        "hood_height": 0.79,
        "beltline_height": 0.93,
        "cabin_start": 0.49,
        "cabin_end": 0.21,
        "cabin_width_ratio": 0.77,
        "rear_deck_height": 0.96,
        "wheel_radius": 0.33,
        "wheel_width": 0.27,
        "spoke_style": "twin_5",
        "spoiler_type": "gt_wing",
        "headlight_style": "sleek_led",
        "taillight_style": "quad_round",
        "grille_style": "intercooler",
        "exhaust_style": "single_cannon",
        "intake_style": "none",
        "roof_type": "coupe",
        "door_type": "standard",
    },
    "sedan_sport": {
        "length": 4.82,
        "width": 1.90,
        "height": 1.43,
        "front_overhang": 0.95,
        "rear_overhang": 1.00,
        "ground_clearance": 0.13,
        "nose_height": 0.54,
        "hood_height": 0.81,
        "beltline_height": 0.97,
        "cabin_start": 0.52,
        "cabin_end": 0.18,
        "cabin_width_ratio": 0.79,
        "rear_deck_height": 0.99,
        "wheel_radius": 0.34,
        "wheel_width": 0.27,
        "spoke_style": "multi_mesh",
        "spoiler_type": "lip",
        "headlight_style": "sleek_led",
        "taillight_style": "bar_futuristic",
        "grille_style": "split_kidney",
        "exhaust_style": "quad_round",
        "intake_style": "none",
        "roof_type": "coupe",
        "door_type": "standard",
    },
    "hot_hatch": {
        "length": 4.20,
        "width": 1.82,
        "height": 1.43,
        "front_overhang": 0.82,
        "rear_overhang": 0.78,
        "ground_clearance": 0.14,
        "nose_height": 0.56,
        "hood_height": 0.82,
        "beltline_height": 0.96,
        "cabin_start": 0.53,
        "cabin_end": 0.10,
        "cabin_width_ratio": 0.82,
        "rear_deck_height": 0.99,
        "wheel_radius": 0.31,
        "wheel_width": 0.24,
        "spoke_style": "multi_mesh",
        "spoiler_type": "roof_rally",
        "headlight_style": "quad_round_rally",
        "taillight_style": "rect_retro",
        "grille_style": "gti_red_rim",
        "exhaust_style": "dual_left",
        "intake_style": "none",
        "roof_type": "hatch",
        "door_type": "standard",
    },
    "suv_boxy": {
        "length": 4.92,
        "width": 1.99,
        "height": 1.97,
        "front_overhang": 0.87,
        "rear_overhang": 1.12,
        "ground_clearance": 0.25,
        "nose_height": 1.04,
        "hood_height": 1.27,
        "beltline_height": 1.34,
        "cabin_start": 0.56,
        "cabin_end": 0.06,
        "cabin_width_ratio": 0.85,
        "rear_deck_height": 1.34,
        "wheel_radius": 0.40,
        "wheel_width": 0.29,
        "spoke_style": "offroad_beadlock",
        "spoiler_type": "none",
        "headlight_style": "round_classic",
        "taillight_style": "rect_retro",
        "grille_style": "panamericana",
        "exhaust_style": "side_pipes",
        "intake_style": "none",
        "roof_type": "suv_box",
        "door_type": "standard",
        "has_spare_tire": True,
    },
    "suv_sport": {
        "length": 5.08,
        "width": 2.02,
        "height": 1.63,
        "front_overhang": 1.00,
        "rear_overhang": 1.10,
        "ground_clearance": 0.20,
        "nose_height": 0.76,
        "hood_height": 1.06,
        "beltline_height": 1.18,
        "cabin_start": 0.54,
        "cabin_end": 0.14,
        "cabin_width_ratio": 0.79,
        "rear_deck_height": 1.22,
        "wheel_radius": 0.40,
        "wheel_width": 0.30,
        "spoke_style": "twin_5",
        "spoiler_type": "roof_rally",
        "headlight_style": "hex_aggro",
        "taillight_style": "hex_aggro",
        "grille_style": "hex_aggro",
        "exhaust_style": "quad_round",
        "intake_style": "hood_vents",
        "roof_type": "coupe",
        "door_type": "standard",
    },
    "classic_roadster": {
        "length": 4.05,
        "width": 1.74,
        "height": 1.18,
        "front_overhang": 0.86,
        "rear_overhang": 0.84,
        "ground_clearance": 0.13,
        "nose_height": 0.50,
        "hood_height": 0.74,
        "beltline_height": 0.81,
        "cabin_start": 0.45,
        "cabin_end": 0.22,
        "cabin_width_ratio": 0.76,
        "rear_deck_height": 0.79,
        "wheel_radius": 0.31,
        "wheel_width": 0.24,
        "spoke_style": "wire_classic",
        "spoiler_type": "none",
        "headlight_style": "round_classic",
        "taillight_style": "round_classic",
        "grille_style": "oval_mouth",
        "exhaust_style": "side_pipes",
        "intake_style": "hood_scoop",
        "roof_type": "roadster",
        "door_type": "standard",
    },
    "pickup": {
        "length": 5.75,
        "width": 2.15,
        "height": 1.98,
        "front_overhang": 1.00,
        "rear_overhang": 1.16,
        "ground_clearance": 0.31,
        "nose_height": 1.12,
        "hood_height": 1.38,
        "beltline_height": 1.42,
        "cabin_start": 0.56,
        "cabin_end": 0.32,
        "cabin_width_ratio": 0.85,
        "rear_deck_height": 1.40,
        "wheel_radius": 0.44,
        "wheel_width": 0.32,
        "spoke_style": "offroad_beadlock",
        "spoiler_type": "none",
        "headlight_style": "quad_rect",
        "taillight_style": "rect_retro",
        "grille_style": "raptor_bold",
        "exhaust_style": "quad_round",
        "intake_style": "hood_vents",
        "roof_type": "pickup_cab",
        "door_type": "standard",
    },
}

SORT_CLAUSES = {
    "hp_desc": "horsepower DESC, year DESC",
    "hp_asc": "horsepower ASC, year DESC",
    "year_desc": "year DESC, horsepower DESC",
    "year_asc": "year ASC, horsepower DESC",
    "accel_asc": "zero_to_100 ASC, horsepower DESC",
    "speed_desc": "top_speed_kmh DESC, horsepower DESC",
    "price_desc": "price_eur DESC",
    "name_asc": "brand ASC, model ASC",
}


def _wrap_three_module(
    src: str,
    name: str,
    extra_import_map: dict[str, str] | None = None,
    single_export: str | None = None,
) -> str:
    """Converte um módulo ESM do Three.js (addons/utils) numa IIFE síncrona offline."""
    body = re.sub(
        r"import\s*\{([\s\S]*?)\}\s*from\s*['\"]three['\"];?",
        lambda m: f"const {{{m.group(1)}}} = THREE;",
        src,
    )
    for rel_path, target_var in (extra_import_map or {}).items():
        pattern = rf"import\s*\{{([\s\S]*?)\}}\s*from\s*['\"]{re.escape(rel_path)}['\"];?"
        body = re.sub(pattern, lambda m, tv=target_var: f"const {{{m.group(1)}}} = {tv};", body)

    export_entries: list[tuple[str, str]] = []

    def _strip_inline_export(match: re.Match[str]) -> str:
        export_entries.append((match.group(2), match.group(2)))
        return match.group(1)

    body = re.sub(
        r"(?m)^export\s+((?:async\s+)?function\s+|(?:const|let|var|class)\s+)([A-Za-z_$][\w$]*)",
        _strip_inline_export,
        body,
    )

    block_match = re.search(r"export\s*\{([\s\S]*?)\};?\s*$", body)
    if block_match:
        for item in block_match.group(1).split(","):
            item = item.strip()
            if not item:
                continue
            if " as " in item:
                local_name, public_name = [x.strip() for x in item.split(" as ", 1)]
                export_entries.append((public_name, local_name))
            else:
                export_entries.append((item, item))
        body = body[: block_match.start()].rstrip()

    if not export_entries:
        raise RuntimeError(f"No exports found in {name}")

    if single_export:
        ret_stmt = f"return {single_export};"
    else:
        pairs = [k if k == v else f"{k}: {v}" for k, v in export_entries]
        ret_stmt = "return { " + ", ".join(pairs) + " };"

    return f"const {name} = (function (THREE) {{\n{body}\n{ret_stmt}\n}})(THREE);\n"


def _scan_car_models(cars: list[dict]) -> dict[str, dict]:
    """Deteta ficheiros glTF/GLB reais em models/ e sidecars JSON por ID do carro."""
    if not MODELS_DIR.is_dir():
        return {}

    catalog: dict[str, dict] = {}
    for car in cars:
        car_id = str(car.get("id", "")).strip()
        if not car_id:
            continue

        car_dir = MODELS_DIR / car_id
        candidates = [
            MODELS_DIR / f"{car_id}.glb",
            MODELS_DIR / f"{car_id}.gltf",
            car_dir / "scene.gltf",
            car_dir / "scene.glb",
        ]
        chosen = next((p for p in candidates if p.is_file()), None)
        if chosen is None and car_dir.is_dir():
            sub_models = sorted(
                p for p in car_dir.iterdir() if p.is_file() and p.suffix.lower() in {".glb", ".gltf"}
            )
            if len(sub_models) == 1:
                chosen = sub_models[0]

        if chosen is None:
            continue

        rel_posix = chosen.relative_to(BASE_DIR).as_posix()
        encoded_url = "/".join(quote(part, safe="") for part in rel_posix.split("/"))
        entry: dict[str, object] = {"url": encoded_url}

        for sidecar_path in (MODELS_DIR / f"{car_id}.json", car_dir / "model.json"):
            if sidecar_path.is_file():
                try:
                    raw = json.loads(sidecar_path.read_text(encoding="utf-8"))
                    if isinstance(raw, dict):
                        entry.update(raw)
                        entry["url"] = encoded_url
                    else:
                        print(f"[WARN] Sidecar JSON ignorado em {sidecar_path}: objeto esperado.", file=sys.stderr)
                except Exception as exc:
                    print(f"[WARN] Sidecar JSON inválido em {sidecar_path}: {exc}", file=sys.stderr)
                break

        catalog[car_id] = entry

    return catalog


def build_three_inline_bundle() -> str:
    """Empacota Three.js r170, OrbitControls, RoomEnvironment e GLTFLoader offline."""
    core_src = (VENDOR_THREE_DIR / "three.module.min.js").read_text(encoding="utf-8")
    orbit_src = (VENDOR_THREE_DIR / "OrbitControls.js").read_text(encoding="utf-8")
    room_src = (VENDOR_THREE_DIR / "RoomEnvironment.js").read_text(encoding="utf-8")
    bgu_src = (VENDOR_THREE_DIR / "BufferGeometryUtils.js").read_text(encoding="utf-8")
    gltf_src = (VENDOR_THREE_DIR / "GLTFLoader.js").read_text(encoding="utf-8")

    export_idx = core_src.rfind("export{")
    if export_idx == -1:
        raise RuntimeError("Export block not found in three.module.min.js")

    export_match = re.match(r"export\{([^}]*)\};?\s*$", core_src[export_idx:])
    if not export_match:
        raise RuntimeError("Malformed export block in three.module.min.js")

    props: list[str] = []
    for item in export_match.group(1).split(","):
        item = item.strip()
        if not item:
            continue
        if " as " in item:
            local_name, public_name = [x.strip() for x in item.split(" as ", 1)]
            props.append(f"{public_name}:{local_name}")
        else:
            props.append(item)

    core_iife = (
        "const THREE = (function () {\n"
        + core_src[:export_idx]
        + "\nreturn {"
        + ",".join(props)
        + "};\n})();\n"
    )

    orbit_iife = _wrap_three_module(orbit_src, "OrbitControls", single_export="OrbitControls")
    room_iife = _wrap_three_module(room_src, "RoomEnvironment", single_export="RoomEnvironment")
    bgu_iife = _wrap_three_module(bgu_src, "BufferGeometryUtils")
    gltf_iife = _wrap_three_module(
        gltf_src,
        "GLTFLoader",
        extra_import_map={"../utils/BufferGeometryUtils.js": "BufferGeometryUtils"},
        single_export="GLTFLoader",
    )
    return (
        core_iife
        + "\n"
        + orbit_iife
        + "\n"
        + room_iife
        + "\n"
        + bgu_iife
        + "\n"
        + gltf_iife
        + "\nwindow.GLTFLoader = GLTFLoader;\n"
    )


def _load_embedded_dataset() -> tuple[list[dict], dict]:
    cars = get_cars_catalog()
    stats = {
        "total": len(cars),
        "max_hp": max((c["horsepower"] for c in cars), default=1914),
        "min_year": min((c["year"] for c in cars), default=1954),
        "max_year": max((c["year"] for c in cars), default=2025),
        "max_speed": max((c["top_speed_kmh"] for c in cars), default=500),
        "best_accel": min((c["zero_to_100"] for c in cars), default=1.81),
    }
    return cars, stats


def gerar_showroom_html() -> str:
    """Gera todo o index.html autónomo e offline do Auto3D Showroom."""
    cars, stats = _load_embedded_dataset()
    car_models = _scan_car_models(cars)
    cars_json = json.dumps(cars, ensure_ascii=False).replace("</", "<\\/")
    stats_json = json.dumps(stats, ensure_ascii=False).replace("</", "<\\/")
    models_json = json.dumps(car_models, ensure_ascii=False).replace("</", "<\\/")
    three_bundle = build_three_inline_bundle()

    html_doc = r"""<!DOCTYPE html>
<html lang="pt-PT">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Auto3D Showroom — Oficina 3D &amp; Base de Dados Automóvel</title>
  <style>
__SHOWROOM_CSS__
  </style>
</head>
<body>
  <div class="app-shell">
    <!-- Top Bar -->
    <header class="topbar">
      <div class="topbar-left">
        <button id="toggleCatalogBtn" class="icon-btn" title="Alternar Catálogo">
          <span class="hamburger">☰</span>
        </button>
        <div class="brand-logo">
          <span class="logo-mark">◆</span>
          <div>
            <span class="logo-title">AUTO3D</span>
            <span class="logo-sub">SHOWROOM INTERATIVO</span>
          </div>
        </div>
        <span id="dbCountBadge" class="db-badge">A carregar BD...</span>
      </div>

      <div class="topbar-actions">
        <button id="prevCarBtn" class="nav-pill" title="Carro anterior (←)">‹ Anterior</button>
        <button id="nextCarBtn" class="nav-pill" title="Próximo carro (→)">Próximo ›</button>
        <button id="toggleSpecsBtn" class="icon-btn" title="Alternar Ficha Técnica">ℹ</button>
      </div>
    </header>

    <!-- Main Split Workspace -->
    <div class="workspace">
      <!-- Left Sidebar: Database Catalog -->
      <aside id="catalogSidebar" class="sidebar left-sidebar">
        <div class="sidebar-header">
          <div class="search-wrap">
            <span class="search-icon">⌕</span>
            <input
              id="searchInput"
              type="search"
              placeholder="Pesquisar marca, modelo, motor, ano..."
              autocomplete="off"
            />
          </div>

          <div id="categoryChips" class="chips-row" aria-label="Categorias"></div>

          <div class="filter-grid">
            <select id="brandFilter" aria-label="Filtrar por marca">
              <option value="Todas">Todas as Marcas</option>
            </select>
            <select id="drivetrainFilter" aria-label="Filtrar por tração">
              <option value="Todas">Tração: Todas</option>
            </select>
            <select id="sortSelect" aria-label="Ordenar por">
              <option value="hp_desc">Mais Potentes (cv)</option>
              <option value="accel_asc">Mais Rápidos (0-100)</option>
              <option value="speed_desc">Vel. Máxima</option>
              <option value="year_desc">Mais Recentes</option>
              <option value="year_asc">Mais Clássicos</option>
              <option value="price_desc">Maior Valor (€)</option>
              <option value="name_asc">Nome (A-Z)</option>
            </select>
          </div>

          <div class="catalog-meta">
            <span id="visibleCountLabel">0 modelos</span>
            <button id="resetFiltersBtn" class="link-btn" hidden>Limpar filtros</button>
          </div>
        </div>

        <div id="carList" class="car-list" role="listbox" aria-label="Lista de carros"></div>
      </aside>

      <!-- Center: 3D Viewport -->
      <main class="viewport-area">
        <div id="canvasHost" class="canvas-host"></div>

        <!-- Loading / WebGL Fallback Banner -->
        <div id="viewportStatus" class="viewport-status" hidden></div>

        <!-- Hero Info Overlay -->
        <section class="hero-overlay" aria-live="polite">
          <div class="hero-badges">
            <span id="heroCategory" class="badge accent">—</span>
            <span id="heroYear" class="badge">—</span>
            <span id="heroCountry" class="badge">—</span>
            <span id="heroDrivetrain" class="badge outline">—</span>
          </div>
          <h1 id="heroTitle" class="hero-title">A carregar...</h1>
          <p id="heroEngine" class="hero-engine">—</p>
          <p id="heroDesc" class="hero-desc"></p>
        </section>

        <!-- Camera Presets -->
        <div class="camera-bar" role="toolbar" aria-label="Ângulos de Câmara">
          <button class="cam-btn active" data-cam="threeQuarter">3/4 Frente</button>
          <button class="cam-btn" data-cam="side">Perfil</button>
          <button class="cam-btn" data-cam="rear">Traseira</button>
          <button class="cam-btn" data-cam="top">Topo</button>
          <button class="cam-btn" data-cam="wheel">Roda &amp; Travões</button>
          <button class="cam-btn" data-cam="interior">Interior</button>
          <button class="cam-btn" data-cam="engine">Motor</button>
          <button class="cam-btn" id="resetCamBtn" title="Resetar Câmara (R)">↺</button>
        </div>

        <!-- Autopsy Mechanical Inspector Panel -->
        <aside id="autopsyPanel" class="autopsy-panel" hidden aria-label="Inspetor de Autópsia">
          <div class="autopsy-head">
            <div class="autopsy-title-wrap">
              <span class="autopsy-badge">AUTÓPSIA</span>
              <strong id="autopsySubtitle">Anatomia Interna</strong>
            </div>
            <div class="autopsy-head-actions">
              <button id="expandAutopsySvgBtn" class="autopsy-mini-btn" title="Expandir Diagrama SVG Realista">⤢ SVG</button>
              <button id="closeAutopsyBtn" class="autopsy-mini-btn" title="Fechar Autópsia">✕</button>
            </div>
          </div>

          <div class="autopsy-sliders single">
            <label>
              <span>Vista Explodida <strong id="autopsyExplodeVal">75%</strong></span>
              <input id="autopsyExplodeSlider" type="range" min="0" max="100" value="75" />
            </label>
          </div>

          <div id="autopsySubsystemChips" class="autopsy-chips">
            <button class="autopsy-chip active" data-subsys="all">Tudo</button>
            <button class="autopsy-chip" data-subsys="engine">Motor</button>
            <button class="autopsy-chip" data-subsys="drivetrain">Transmissão</button>
            <button class="autopsy-chip" data-subsys="suspension">Suspensão</button>
            <button class="autopsy-chip" data-subsys="cooling">Arrefecimento</button>
            <button class="autopsy-chip" data-subsys="exhaust">Escape</button>
            <button class="autopsy-chip" data-subsys="chassis">Chassis &amp; Energia</button>
          </div>

          <div id="autopsySvgHost" class="autopsy-svg-host" title="Clique num componente para inspecionar em 3D"></div>

          <div id="autopsyDetailsHost" class="autopsy-details"></div>
        </aside>

        <!-- Bottom Interactive Controls Dock -->
        <div class="controls-dock">
          <div class="dock-section paint-section">
            <span class="dock-label">Pintura</span>
            <div id="paintSwatches" class="swatch-row"></div>
            <label class="custom-color-wrap" title="Cor personalizada">
              <input id="customColorPicker" type="color" value="#d90416" />
              <span>+</span>
            </label>
            <select id="finishSelect" class="compact-select" title="Acabamento da Pintura">
              <option value="metallic">Metálico</option>
              <option value="solid">Sólido</option>
              <option value="pearl">Pérola</option>
              <option value="matte">Fosco</option>
              <option value="stainless">Inox</option>
            </select>
          </div>

          <div class="dock-divider"></div>

          <div class="dock-section toggles-section">
            <button id="toggleAutopsyBtn" class="ctrl-pill autopsy-pill" title="Modo Autópsia — Vista Explodida (X)">
              <span class="dot"></span> Autópsia
            </button>
            <button id="toggleTurntableBtn" class="ctrl-pill active" title="Rotação Automática">
              <span class="dot"></span> Plataforma
            </button>
            <button id="toggleDoorsBtn" class="ctrl-pill" title="Abrir/Fechar Portas (P)">
              Portas
            </button>
            <button id="toggleHoodBtn" class="ctrl-pill" title="Abrir/Fechar Capot (H)">
              Capot
            </button>
            <button id="toggleLightsBtn" class="ctrl-pill" title="Ligar/Desligar Faróis (L)">
              Faróis
            </button>
            <button id="togglePopupsBtn" class="ctrl-pill" hidden title="Faróis Escamoteáveis">
              Escamoteáveis
            </button>
            <button id="toggleDriveBtn" class="ctrl-pill" title="Rodar Rodas &amp; Direção">
              Rodar Rodas
            </button>
            <button id="toggleWireframeBtn" class="ctrl-pill" title="Malha 3D CAD">
              Wireframe 3D
            </button>
            <button id="toggleGarageBtn" class="ctrl-pill garage-pill active" title="Alternar Oficina 3D DKM (G)">
              <span class="dot"></span> Oficina 3D
            </button>
            <button id="togglePerfModeBtn" class="ctrl-pill perf-pill" title="Alternar Modo Leve (M)">
              <span class="dot"></span> Modo Leve
            </button>
          </div>

          <div class="dock-divider"></div>

          <div class="dock-section studio-section">
            <span class="dock-label">Estúdio</span>
            <select id="studioThemeSelect" class="compact-select" aria-label="Ambiente do Estúdio">
              <option value="dark_studio">Obsidian</option>
              <option value="cyber_neon">Garagem Neon</option>
              <option value="white_cyclo">Ciclorama Branco</option>
              <option value="sunset_drive">Pôr do Sol</option>
            </select>
          </div>
        </div>
      </main>

      <!-- Right Sidebar: Telemetry & Specifications -->
      <aside id="specsSidebar" class="sidebar right-sidebar">
        <div class="specs-header">
          <h2>Ficha Técnica</h2>
        </div>

        <div class="telemetry-grid">
          <div class="stat-box highlight">
            <span class="stat-label">Potência</span>
            <strong id="specHp" class="stat-value">—</strong>
          </div>
          <div class="stat-box highlight">
            <span class="stat-label">0–100 km/h</span>
            <strong id="specAccel" class="stat-value">—</strong>
          </div>
          <div class="stat-box">
            <span class="stat-label">Vel. Máxima</span>
            <strong id="specSpeed" class="stat-value">—</strong>
          </div>
          <div class="stat-box">
            <span class="stat-label">Binário</span>
            <strong id="specTorque" class="stat-value">—</strong>
          </div>
          <div class="stat-box">
            <span class="stat-label">Peso</span>
            <strong id="specWeight" class="stat-value">—</strong>
          </div>
          <div class="stat-box">
            <span class="stat-label">Valor Estimado</span>
            <strong id="specPrice" class="stat-value">—</strong>
          </div>
        </div>

        <div class="perf-bars">
          <h3>Índices de Performance</h3>
          <div class="bar-item">
            <div class="bar-head"><span>Potência</span><span id="barHpVal">0</span></div>
            <div class="bar-track"><div id="barHpFill" class="bar-fill"></div></div>
          </div>
          <div class="bar-item">
            <div class="bar-head"><span>Aceleração</span><span id="barAccelVal">0</span></div>
            <div class="bar-track"><div id="barAccelFill" class="bar-fill cyan"></div></div>
          </div>
          <div class="bar-item">
            <div class="bar-head"><span>Velocidade Ponta</span><span id="barSpeedVal">0</span></div>
            <div class="bar-track"><div id="barSpeedFill" class="bar-fill amber"></div></div>
          </div>
          <div class="bar-item">
            <div class="bar-head"><span>Relação Peso/Potência</span><span id="barPwrVal">0</span></div>
            <div class="bar-track"><div id="barPwrFill" class="bar-fill emerald"></div></div>
          </div>
        </div>

        <div class="detail-rows">
          <h3>Arquitetura &amp; Dimensões 3D</h3>
          <div class="detail-row"><span>Motorização</span><strong id="specEngineFull">—</strong></div>
          <div class="detail-row"><span>Transmissão</span><strong id="specTrans">—</strong></div>
          <div class="detail-row"><span>Tração</span><strong id="specDriveFull">—</strong></div>
          <div class="detail-row"><span>Comprimento</span><strong id="specLength">—</strong></div>
          <div class="detail-row"><span>Largura</span><strong id="specWidth">—</strong></div>
          <div class="detail-row"><span>Altura</span><strong id="specHeight">—</strong></div>
          <div class="detail-row"><span>Portas / Carroçaria</span><strong id="specBodyType">—</strong></div>
        </div>
      </aside>
    </div>
  </div>

  <!-- Full-Screen Realistic SVG Cutaway Modal -->
  <div id="autopsySvgModal" class="modal-backdrop" hidden>
    <div class="modal-card svg-modal-card">
      <div class="modal-head">
        <div>
          <h2 id="autopsyModalTitle">Diagrama Técnico de Autópsia (SVG)</h2>
          <p id="autopsyModalSub" class="svg-modal-sub">Clique em qualquer componente interno para inspecionar e focar</p>
        </div>
        <button class="close-modal-btn" data-close="autopsySvgModal">✕</button>
      </div>
      <div id="autopsySvgModalHost" class="autopsy-svg-modal-host"></div>
      <div id="autopsyModalDetailsHost" class="autopsy-modal-details"></div>
    </div>
  </div>

  <script>
window.__EMBEDDED_CARS__ = __EMBEDDED_CARS_JSON__;
window.__EMBEDDED_STATS__ = __EMBEDDED_STATS_JSON__;
window.__CAR_MODELS__ = __CAR_MODELS_JSON__;
  </script>
  <script>
__THREE_INLINE_BUNDLE__
  </script>
  <script>
__REALISM_AND_TEXTURES_JS__
__MESH_KIT_JS__
__CAR_DESIGN_DNA_JS__
__STUDIO_AND_GARAGE_JS__
__AUTOPSY_3D_JS__
__AUTOPSY_SVG_JS__
__CAR_BUILDER_JS__
__SHOWROOM_APP_JS__
  </script>
</body>
</html>
"""

    return (
        html_doc.replace("__SHOWROOM_CSS__", SHOWROOM_CSS)
        .replace("__EMBEDDED_CARS_JSON__", cars_json)
        .replace("__EMBEDDED_STATS_JSON__", stats_json)
        .replace("__CAR_MODELS_JSON__", models_json)
        .replace("__THREE_INLINE_BUNDLE__", three_bundle)
        .replace("__REALISM_AND_TEXTURES_JS__", REALISM_AND_TEXTURES_JS)
        .replace("__MESH_KIT_JS__", MESH_KIT_JS)
        .replace("__CAR_DESIGN_DNA_JS__", CAR_DESIGN_DNA_JS)
        .replace("__STUDIO_AND_GARAGE_JS__", STUDIO_AND_GARAGE_JS)
        .replace("__AUTOPSY_3D_JS__", AUTOPSY_3D_JS)
        .replace("__AUTOPSY_SVG_JS__", AUTOPSY_SVG_JS)
        .replace("__CAR_BUILDER_JS__", CAR_BUILDER_JS)
        .replace("__SHOWROOM_APP_JS__", SHOWROOM_APP_JS)
    )


def gerar_404_html() -> str:
    """Gera a página 404 estática consistente com o tema escuro Auto3D Showroom."""
    return r"""<!DOCTYPE html>
<html lang="pt-PT">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Auto3D Showroom — Página não encontrada</title>
  <style>
    :root { color-scheme: dark; }
    body {
      margin: 0;
      min-height: 100vh;
      background-color: #060910;
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
      background-size: 28px 28px;
      color: #f1f5f9;
      font-family: 'Segoe UI', Inter, system-ui, -apple-system, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .box {
      max-width: 440px;
      width: 100%;
      background: #0d111a;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-top: 3px solid #38bdf8;
      border-radius: 14px;
      padding: 28px 24px;
      text-align: center;
      box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.9);
    }
    h1 {
      margin: 0 0 10px;
      font-size: 1.2rem;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #f1f5f9;
    }
    p {
      margin: 0 0 20px;
      color: #94a3b8;
      font-size: 0.92rem;
      line-height: 1.5;
    }
    a {
      display: inline-block;
      background: #141a27;
      color: #f1f5f9;
      border: 1px solid rgba(56, 189, 248, 0.32);
      text-decoration: none;
      font-weight: 600;
      font-size: 0.85rem;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      padding: 11px 20px;
      border-radius: 9px;
      transition: background 0.18s ease, border-color 0.18s ease, transform 0.15s ease;
    }
    a:hover {
      background: linear-gradient(135deg, #0284c7, #2563eb);
      border-color: #38bdf8;
      color: #ffffff;
      transform: translateY(-1px);
    }
  </style>
</head>
<body>
  <main class="box">
    <h1>Página não encontrada</h1>
    <p>Esta rota não existe. Podes voltar diretamente ao Auto3D Showroom.</p>
    <a id="voltar-link" href="./">Voltar ao Showroom</a>
  </main>
  <script>
    (function () {
      const link = document.getElementById('voltar-link');
      if (!link) return;
      if (window.location.hostname.endsWith('.github.io')) {
        const segs = window.location.pathname.split('/').filter(Boolean);
        link.href = segs.length > 0 ? '/' + segs[0] + '/' : '/';
      } else {
        link.href = '/';
      }
    })();
  </script>
</body>
</html>
"""


def guardar_index_html() -> Path:
    """Gera primeiro o HTML completo em memória e só depois grava index.html e 404.html na raiz."""
    conteudo_html = gerar_showroom_html()
    caminho_index = BASE_DIR / "index.html"
    caminho_index.write_text(conteudo_html, encoding="utf-8")

    caminho_404 = BASE_DIR / "404.html"
    caminho_404.write_text(gerar_404_html(), encoding="utf-8")
    print(f"[OK] Ficheiros gerados com sucesso: {caminho_index.name} ({len(conteudo_html)} bytes) + {caminho_404.name}")
    return caminho_index


def get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def row_to_dict(row: sqlite3.Row) -> dict:
    item = dict(row)
    item["palette"] = json.loads(item.pop("palette_json"))
    item["geometry"] = json.loads(item.pop("geometry_json"))
    return item


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug or "custom-car"


def ensure_database() -> None:
    if not DB_PATH.exists():
        init_db()


class ShowroomHandler(BaseHTTPRequestHandler):
    server_version = "Auto3DShowroom/2.0"

    def _send_json(self, payload: object, status: int = HTTPStatus.OK) -> None:
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def _send_error_json(self, message: str, status: int) -> None:
        self._send_json({"error": message}, status=status)

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            with get_conn() as conn:
                total = conn.execute("SELECT COUNT(*) FROM cars").fetchone()[0]
            self._send_json({"status": "ok", "count": total})
            return

        if path == "/api/filters":
            self._handle_filters()
            return

        if path == "/api/cars":
            self._handle_list_cars(parse_qs(parsed.query))
            return

        if path.startswith("/api/cars/"):
            car_id = unquote(path.removeprefix("/api/cars/")).strip("/")
            self._handle_get_car(car_id)
            return

        self._serve_static(path)

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path != "/api/cars":
            self._send_error_json("Endpoint não encontrado.", HTTPStatus.NOT_FOUND)
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_error_json("Content-Length inválido.", HTTPStatus.BAD_REQUEST)
            return

        if length <= 0 or length > 100_000:
            self._send_error_json("Tamanho de pedido inválido.", HTTPStatus.BAD_REQUEST)
            return

        try:
            body = json.loads(self.rfile.read(length).decode("utf-8"))
        except json.JSONDecodeError:
            self._send_error_json("JSON inválido.", HTTPStatus.BAD_REQUEST)
            return

        self._handle_create_car(body)

    def do_DELETE(self) -> None:
        parsed = urlparse(self.path)
        if not parsed.path.startswith("/api/cars/"):
            self._send_error_json("Endpoint não encontrado.", HTTPStatus.NOT_FOUND)
            return
        car_id = unquote(parsed.path.removeprefix("/api/cars/")).strip("/")
        with get_conn() as conn:
            row = conn.execute("SELECT is_custom FROM cars WHERE id = ?", (car_id,)).fetchone()
            if row is None:
                self._send_error_json("Carro não encontrado.", HTTPStatus.NOT_FOUND)
                return
            if row["is_custom"] != 1:
                self._send_error_json(
                    "Os modelos base do catálogo não podem ser removidos.",
                    HTTPStatus.FORBIDDEN,
                )
                return
            conn.execute("DELETE FROM cars WHERE id = ?", (car_id,))
            conn.commit()
        self._send_json({"deleted": car_id})

    def _handle_filters(self) -> None:
        with get_conn() as conn:
            categories = [
                {"name": r["category"], "count": r["cnt"]}
                for r in conn.execute(
                    "SELECT category, COUNT(*) AS cnt FROM cars GROUP BY category ORDER BY cnt DESC, category ASC"
                ).fetchall()
            ]
            brands = [
                {"name": r["brand"], "count": r["cnt"]}
                for r in conn.execute(
                    "SELECT brand, COUNT(*) AS cnt FROM cars GROUP BY brand ORDER BY brand ASC"
                ).fetchall()
            ]
            drivetrains = [
                r[0] for r in conn.execute("SELECT DISTINCT drivetrain FROM cars ORDER BY drivetrain ASC").fetchall()
            ]
            stats_row = conn.execute(
                """
                SELECT
                    COUNT(*) AS total,
                    MAX(horsepower) AS max_hp,
                    MIN(year) AS min_year,
                    MAX(year) AS max_year,
                    MAX(top_speed_kmh) AS max_speed,
                    MIN(zero_to_100) AS best_accel
                FROM cars
                """
            ).fetchone()

        self._send_json(
            {
                "categories": categories,
                "brands": brands,
                "drivetrains": drivetrains,
                "stats": dict(stats_row),
            }
        )

    def _handle_list_cars(self, params: dict[str, list[str]]) -> None:
        where_clauses: list[str] = []
        sql_params: list[object] = []

        q = (params.get("q", [""])[0]).strip()
        if q:
            like = f"%{q}%"
            where_clauses.append(
                "(brand LIKE ? OR model LIKE ? OR engine LIKE ? OR country LIKE ? OR category LIKE ? OR CAST(year AS TEXT) LIKE ?)"
            )
            sql_params.extend([like, like, like, like, like, like])

        category = (params.get("category", [""])[0]).strip()
        if category and category != "Todos":
            where_clauses.append("category = ?")
            sql_params.append(category)

        brand = (params.get("brand", [""])[0]).strip()
        if brand and brand != "Todas":
            where_clauses.append("brand = ?")
            sql_params.append(brand)

        drivetrain = (params.get("drivetrain", [""])[0]).strip()
        if drivetrain and drivetrain != "Todas":
            where_clauses.append("drivetrain = ?")
            sql_params.append(drivetrain)

        sort_key = (params.get("sort", ["hp_desc"])[0]).strip()
        order_by = SORT_CLAUSES.get(sort_key, SORT_CLAUSES["hp_desc"])

        sql = "SELECT * FROM cars"
        if where_clauses:
            sql += " WHERE " + " AND ".join(where_clauses)
        sql += f" ORDER BY {order_by}"

        with get_conn() as conn:
            rows = conn.execute(sql, sql_params).fetchall()

        self._send_json({"cars": [row_to_dict(r) for r in rows], "count": len(rows)})

    def _handle_get_car(self, car_id: str) -> None:
        with get_conn() as conn:
            row = conn.execute("SELECT * FROM cars WHERE id = ?", (car_id,)).fetchone()
        if row is None:
            self._send_error_json("Carro não encontrado.", HTTPStatus.NOT_FOUND)
            return
        self._send_json(row_to_dict(row))

    def _handle_create_car(self, data: dict) -> None:
        required = ("brand", "model", "year", "category", "engine", "horsepower")
        missing = [field for field in required if not str(data.get(field, "")).strip()]
        if missing:
            self._send_error_json(f"Campos obrigatórios em falta: {', '.join(missing)}", HTTPStatus.BAD_REQUEST)
            return

        brand = str(data["brand"]).strip()
        model = str(data["model"]).strip()
        try:
            year = int(data["year"])
            horsepower = int(data["horsepower"])
            torque_nm = int(data.get("torque_nm") or round(horsepower * 1.1))
            zero_to_100 = float(data.get("zero_to_100") or 3.8)
            top_speed_kmh = int(data.get("top_speed_kmh") or 290)
            weight_kg = int(data.get("weight_kg") or 1550)
            price_eur = int(data.get("price_eur") or 140000)
        except (TypeError, ValueError):
            self._send_error_json("Valores numéricos inválidos.", HTTPStatus.BAD_REQUEST)
            return

        body_style = str(data.get("body_style") or "wedge_supercar")
        template = dict(STYLE_TEMPLATES.get(body_style, STYLE_TEMPLATES["wedge_supercar"]))
        template["body_style"] = body_style
        if data.get("spoiler_type"):
            template["spoiler_type"] = str(data["spoiler_type"])
        if data.get("door_type"):
            template["door_type"] = str(data["door_type"])
        if data.get("spoke_style"):
            template["spoke_style"] = str(data["spoke_style"])
        template["has_popups"] = bool(data.get("has_popups", False))
        template["has_stripes"] = bool(data.get("has_stripes", False))
        template["stripe_color"] = str(data.get("stripe_color") or "#f3f5f8")
        template["has_rollcage"] = bool(data.get("has_rollcage", False))

        default_color = str(data.get("default_color") or "#e11d48")
        paint_finish = str(data.get("paint_finish") or "metallic")
        caliper_color = str(data.get("caliper_color") or "#ef4444")
        interior_color = str(data.get("interior_color") or "#1e2026")
        palette = [
            {"name": "Cor Principal", "hex": default_color, "finish": paint_finish},
            {"name": "Preto Carbono", "hex": "#181a20", "finish": "metallic"},
            {"name": "Branco Pérola", "hex": "#f1f4f8", "finish": "pearl"},
        ]

        base_id = slugify(f"{brand}-{model}-{year}")
        car_id = base_id
        with get_conn() as conn:
            idx = 2
            while conn.execute("SELECT 1 FROM cars WHERE id = ?", (car_id,)).fetchone() is not None:
                car_id = f"{base_id}-{idx}"
                idx += 1

            record = {
                "id": car_id,
                "brand": brand,
                "model": model,
                "year": year,
                "category": str(data["category"]).strip(),
                "country": str(data.get("country") or "Personalizado").strip(),
                "engine": str(data["engine"]).strip(),
                "horsepower": horsepower,
                "torque_nm": torque_nm,
                "zero_to_100": zero_to_100,
                "top_speed_kmh": top_speed_kmh,
                "drivetrain": str(data.get("drivetrain") or "RWD").strip(),
                "transmission": str(data.get("transmission") or "7-vel. Dupla Embraiagem").strip(),
                "weight_kg": weight_kg,
                "price_eur": price_eur,
                "description": str(
                    data.get("description")
                    or f"Modelo personalizado {brand} {model} ({year}) adicionado à base de dados Auto3D."
                ).strip(),
                "default_color": default_color,
                "paint_finish": paint_finish,
                "palette_json": json.dumps(palette, ensure_ascii=False),
                "interior_color": interior_color,
                "caliper_color": caliper_color,
                "geometry_json": json.dumps(template, ensure_ascii=False),
                "is_custom": 1,
            }

            conn.execute(
                """
                INSERT INTO cars (
                    id, brand, model, year, category, country, engine,
                    horsepower, torque_nm, zero_to_100, top_speed_kmh,
                    drivetrain, transmission, weight_kg, price_eur, description,
                    default_color, paint_finish, palette_json, interior_color,
                    caliper_color, geometry_json, is_custom
                ) VALUES (
                    :id, :brand, :model, :year, :category, :country, :engine,
                    :horsepower, :torque_nm, :zero_to_100, :top_speed_kmh,
                    :drivetrain, :transmission, :weight_kg, :price_eur, :description,
                    :default_color, :paint_finish, :palette_json, :interior_color,
                    :caliper_color, :geometry_json, :is_custom
                )
                """,
                record,
            )
            conn.commit()
            row = conn.execute("SELECT * FROM cars WHERE id = ?", (car_id,)).fetchone()

        self._send_json(row_to_dict(row), status=HTTPStatus.CREATED)

    def _serve_static(self, req_path: str) -> None:
        clean = unquote(req_path.split("?")[0]).lstrip("/")
        if not clean:
            clean = "index.html"

        base_resolved = BASE_DIR.resolve()
        models_resolved = MODELS_DIR.resolve()
        target = (BASE_DIR / clean).resolve()
        is_root_static = (
            target.parent == base_resolved
            and target.name in ("index.html", "404.html")
            and target.is_file()
        )
        is_model_asset = (
            target.is_relative_to(models_resolved)
            and target.suffix.lower() in MODEL_ALLOWED_EXTS
            and target.is_file()
        )
        if not target.is_relative_to(base_resolved) or not (is_root_static or is_model_asset):
            not_found_file = BASE_DIR / "404.html"
            if not_found_file.is_file():
                data = not_found_file.read_bytes()
                self.send_response(HTTPStatus.NOT_FOUND)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
            else:
                self.send_error(HTTPStatus.NOT_FOUND, "Ficheiro não encontrado")
            return

        ext = target.suffix.lower()
        if ext == ".html":
            mime = "text/html; charset=utf-8"
        elif ext == ".glb":
            mime = "model/gltf-binary"
        elif ext == ".gltf":
            mime = "model/gltf+json"
        elif ext == ".bin":
            mime = "application/octet-stream"
        else:
            mime, _ = mimetypes.guess_type(str(target))

        data = target.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", mime or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        if is_model_asset:
            self.send_header("Cache-Control", "max-age=3600")
        self.end_headers()
        self.wfile.write(data)


def iniciar_servidor(host: str = "127.0.0.1", port: int = 8080, open_browser: bool = True) -> None:
    """Gera index.html + 404.html, prepara a BD e arranca o servidor web Python."""
    guardar_index_html()
    ensure_database()
    httpd = ThreadingHTTPServer((host, port), ShowroomHandler)
    url = f"http://{host}:{port}"
    print(f"Auto3D Showroom ativo em {url} (Pressiona Ctrl+C para sair)", flush=True)
    if open_browser:
        try:
            webbrowser.open(url)
        except Exception:
            pass
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor encerrado.")
    finally:
        httpd.server_close()


def main() -> None:
    parser = argparse.ArgumentParser(description="Auto3D Showroom — Python + HTML Generator & Server")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8080)
    parser.add_argument("--build-only", action="store_true", help="Gera apenas index.html e 404.html sem iniciar servidor.")
    parser.add_argument("--no-browser", action="store_true", help="Não abre o navegador automaticamente.")
    args = parser.parse_args()

    if args.build_only:
        guardar_index_html()
    else:
        iniciar_servidor(host=args.host, port=args.port, open_browser=not args.no_browser)


if __name__ == "__main__":
    main()
