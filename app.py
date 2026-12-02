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
import struct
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
MAX_GLB_UPLOAD_BYTES = 120 * 1024 * 1024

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
    "classic_gt": {
        "length": 4.48,
        "width": 1.82,
        "height": 1.29,
        "front_overhang": 0.94,
        "rear_overhang": 0.96,
        "ground_clearance": 0.13,
        "nose_height": 0.50,
        "hood_height": 0.76,
        "beltline_height": 0.87,
        "cabin_start": 0.48,
        "cabin_end": 0.19,
        "cabin_width_ratio": 0.75,
        "rear_deck_height": 0.88,
        "wheel_radius": 0.32,
        "wheel_width": 0.25,
        "spoke_style": "wire_classic",
        "spoiler_type": "none",
        "headlight_style": "round_classic",
        "taillight_style": "round_classic",
        "grille_style": "oval_mouth",
        "exhaust_style": "dual_round",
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
    "wagon_estate": {
        "length": 4.90,
        "width": 1.92,
        "height": 1.48,
        "front_overhang": 0.94,
        "rear_overhang": 1.04,
        "ground_clearance": 0.14,
        "nose_height": 0.55,
        "hood_height": 0.82,
        "beltline_height": 0.98,
        "cabin_start": 0.54,
        "cabin_end": 0.06,
        "cabin_width_ratio": 0.81,
        "rear_deck_height": 1.01,
        "wheel_radius": 0.34,
        "wheel_width": 0.27,
        "spoke_style": "multi_mesh",
        "spoiler_type": "roof_rack",
        "headlight_style": "sleek_led",
        "taillight_style": "bar_futuristic",
        "grille_style": "hex_aggro",
        "exhaust_style": "quad_round",
        "intake_style": "none",
        "roof_type": "wagon",
        "door_type": "standard",
    },
    "van_passenger": {
        "length": 5.05,
        "width": 1.98,
        "height": 1.92,
        "front_overhang": 0.88,
        "rear_overhang": 0.98,
        "ground_clearance": 0.16,
        "nose_height": 0.84,
        "hood_height": 1.14,
        "beltline_height": 1.20,
        "cabin_start": 0.70,
        "cabin_end": 0.04,
        "cabin_width_ratio": 0.86,
        "rear_deck_height": 1.22,
        "wheel_radius": 0.35,
        "wheel_width": 0.25,
        "spoke_style": "twin_5",
        "spoiler_type": "roof_rally",
        "headlight_style": "sleek_led",
        "taillight_style": "bar_futuristic",
        "grille_style": "splitter_wide",
        "exhaust_style": "none_ev",
        "intake_style": "none",
        "roof_type": "van_passenger",
        "door_type": "standard",
    },
    "van_cargo": {
        "length": 5.35,
        "width": 2.04,
        "height": 2.28,
        "front_overhang": 0.90,
        "rear_overhang": 1.06,
        "ground_clearance": 0.19,
        "nose_height": 0.92,
        "hood_height": 1.24,
        "beltline_height": 1.32,
        "cabin_start": 0.72,
        "cabin_end": 0.03,
        "cabin_width_ratio": 0.89,
        "rear_deck_height": 1.34,
        "wheel_radius": 0.36,
        "wheel_width": 0.25,
        "spoke_style": "multi_mesh",
        "spoiler_type": "roof_rack",
        "headlight_style": "quad_rect",
        "taillight_style": "rect_retro",
        "grille_style": "intercooler",
        "exhaust_style": "dual_left",
        "intake_style": "none",
        "roof_type": "van_cargo",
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
    "cyber_wedge": {
        "length": 5.65,
        "width": 2.08,
        "height": 1.79,
        "front_overhang": 0.96,
        "rear_overhang": 1.06,
        "ground_clearance": 0.28,
        "nose_height": 0.98,
        "hood_height": 1.24,
        "beltline_height": 1.32,
        "cabin_start": 0.62,
        "cabin_end": 0.24,
        "cabin_width_ratio": 0.82,
        "rear_deck_height": 1.30,
        "wheel_radius": 0.42,
        "wheel_width": 0.31,
        "spoke_style": "aero_disc",
        "spoiler_type": "none",
        "headlight_style": "sleek_led",
        "taillight_style": "bar_futuristic",
        "grille_style": "ev_clean",
        "exhaust_style": "none_ev",
        "intake_style": "none",
        "roof_type": "cyber_wedge",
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
        return match.group(1) + match.group(2)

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
        "max_hp": max((c["horsepower"] for c in cars), default=1000),
        "min_year": min((c["year"] for c in cars), default=1960),
        "max_year": max((c["year"] for c in cars), default=2025),
        "max_speed": max((c["top_speed_kmh"] for c in cars), default=350),
        "best_accel": min((c["zero_to_100"] for c in cars), default=2.0),
    }
    return cars, stats


def gerar_showroom_html() -> str:
    """Gera todo o index.html autónomo e offline do Auto3D Showroom."""
    cars, stats = _load_embedded_dataset()
    car_models = _scan_car_models(cars)
    cars_json = json.dumps(cars, ensure_ascii=False).replace("</", "<\\/")
    stats_json = json.dumps(stats, ensure_ascii=False).replace("</", "<\\/")
    models_json = json.dumps(car_models, ensure_ascii=False).replace("</", "<\\/")
    templates_json = json.dumps(STYLE_TEMPLATES, ensure_ascii=False).replace("</", "<\\/")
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
        <button id="openCreateCarBtn" class="action-btn primary" title="Criar novo veículo e guardar na base de dados">+ Criar Veículo</button>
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

        <div id="specActionsBox" class="spec-actions" hidden>
          <h3>Base de Dados &amp; Modelo 3D</h3>
          <div class="spec-actions-row">
            <button id="editDesignBtn" class="action-btn" title="Reabrir este veículo no Estúdio de Design 3D">✏ Editar Design</button>
            <label class="action-btn file-action-btn" for="attachGlbInput" title="Carregar qualquer ficheiro .glb para este veículo">⬆ Carregar .GLB Real</label>
            <input id="attachGlbInput" type="file" accept=".glb" hidden />
            <button id="rotateRealModelBtn" class="action-btn" hidden title="Rodar modelo .GLB 90°">↻ Rodar 90°</button>
            <button id="deleteCustomCarBtn" class="action-btn danger" hidden title="Remover veículo da base de dados">🗑 Eliminar Veículo</button>
          </div>
          <p id="carActionStatus" class="action-status" hidden></p>
        </div>
      </aside>
    </div>
  </div>

  <!-- Live 3D Vehicle Design & Database Creator Studio -->
  <div id="createCarModal" class="modal-backdrop designer-backdrop" hidden>
    <div class="modal-card designer-card">
      <div class="modal-head">
        <div>
          <h2 id="designerModalTitle">Estúdio de Criação 3D</h2>
          <p class="svg-modal-sub">Desenha carros, carrinhas, pick-ups e SUVs ao vivo ou importa um .glb</p>
        </div>
        <button class="close-modal-btn" data-close="createCarModal">✕</button>
      </div>

      <form id="createCarForm" class="create-car-form">
        <div class="designer-section">
          <h3>1. Tipo &amp; Base da Carroçaria</h3>
          <div class="form-grid">
            <label class="form-field full-span">
              <span>Tipo / Base do Veículo</span>
              <select id="newCarBodyStyle">
                <optgroup label="Carrinhas, Furgões &amp; Utilitários">
                  <option value="van_cargo">Carrinha Furgão (Comercial)</option>
                  <option value="van_passenger">Carrinha de Passageiros / Monovolume</option>
                  <option value="wagon_estate">Carrinha Familiar (Station Wagon)</option>
                  <option value="pickup">Pick-up 4x4</option>
                  <option value="suv_boxy">Todo-o-Terreno / SUV Clássico</option>
                  <option value="suv_sport">SUV Desportivo</option>
                </optgroup>
                <optgroup label="Carros &amp; Desportivos">
                  <option value="hot_hatch">Citadino / Hatchback</option>
                  <option value="sedan_sport">Berlina / Sedan Desportiva</option>
                  <option value="jdm_coupe">Coupé Desportivo JDM</option>
                  <option value="front_gt">GT Capot Longo</option>
                  <option value="muscle_coupe">Muscle Coupé</option>
                  <option value="wedge_supercar" selected>Supercarro Cunha</option>
                  <option value="porsche_gt">GT Motor Traseiro</option>
                  <option value="hypercar_aero">Hipercarro Aerodinâmico</option>
                  <option value="classic_gt">GT Clássico</option>
                  <option value="classic_roadster">Roadster Aberto</option>
                  <option value="cyber_wedge">Exoesqueleto Poligonal</option>
                </optgroup>
              </select>
            </label>

            <label class="form-field">
              <span>Cor Principal</span>
              <input id="newCarColor" type="color" value="#0e579b" />
            </label>

            <label class="form-field">
              <span>Acabamento</span>
              <select id="newCarFinish">
                <option value="metallic" selected>Metálico</option>
                <option value="pearl">Pérola</option>
                <option value="solid">Sólido</option>
                <option value="matte">Fosco</option>
                <option value="stainless">Inox</option>
              </select>
            </label>
          </div>
        </div>

        <div class="designer-section">
          <h3>2. Dimensões &amp; Proporções 3D (Ao Vivo)</h3>
          <div class="range-grid">
            <label class="range-field">
              <span>Comprimento <strong id="valLength">4.50 m</strong></span>
              <input id="designLength" type="range" min="3.2" max="6.6" step="0.05" value="4.50" />
            </label>
            <label class="range-field">
              <span>Largura <strong id="valWidth">1.96 m</strong></span>
              <input id="designWidth" type="range" min="1.55" max="2.35" step="0.02" value="1.96" />
            </label>
            <label class="range-field">
              <span>Altura Total <strong id="valHeight">1.22 m</strong></span>
              <input id="designHeight" type="range" min="1.05" max="2.65" step="0.02" value="1.22" />
            </label>
            <label class="range-field">
              <span>Altura ao Solo <strong id="valClearance">0.11 m</strong></span>
              <input id="designClearance" type="range" min="0.07" max="0.40" step="0.01" value="0.11" />
            </label>
            <label class="range-field">
              <span>Frente / Para-choques <strong id="valNoseHeight">0.46 m</strong></span>
              <input id="designNoseHeight" type="range" min="0.34" max="1.45" step="0.02" value="0.46" />
            </label>
            <label class="range-field">
              <span>Altura Capot <strong id="valHoodHeight">0.70 m</strong></span>
              <input id="designHoodHeight" type="range" min="0.48" max="1.75" step="0.02" value="0.70" />
            </label>
            <label class="range-field">
              <span>Início Cabina <strong id="valCabStart">58%</strong></span>
              <input id="designCabStart" type="range" min="0.38" max="0.78" step="0.01" value="0.58" />
            </label>
            <label class="range-field">
              <span>Fim Cabina / Carga <strong id="valCabEnd">22%</strong></span>
              <input id="designCabEnd" type="range" min="0.02" max="0.40" step="0.01" value="0.22" />
            </label>
            <label class="range-field full-span">
              <span>Tamanho das Rodas <strong id="valWheelR">0.34 m</strong></span>
              <input id="designWheelR" type="range" min="0.26" max="0.48" step="0.01" value="0.34" />
            </label>
          </div>
        </div>

        <div class="designer-section">
          <h3>3. Elementos Exteriores &amp; Peças</h3>
          <div class="form-grid">
            <label class="form-field">
              <span>Faróis Dianteiros</span>
              <select id="designHeadlights">
                <option value="sleek_led">LED Afilado Moderno</option>
                <option value="quad_led">LED Quádruplo</option>
                <option value="quad_rect">Retangular Utilitário / Van</option>
                <option value="round_classic">Redondo Clássico</option>
                <option value="quad_halo">Halo Quádruplo Muscle</option>
                <option value="hex_aggro">Agressivo Angular</option>
                <option value="quad_round_rally">Rali Quádruplo</option>
              </select>
            </label>

            <label class="form-field">
              <span>Farolins Traseiros</span>
              <select id="designTaillights">
                <option value="bar_futuristic">Barra LED Contínua</option>
                <option value="sleek_led">LED Duplo Afilado</option>
                <option value="rect_retro">Vertical / Retangular (Carrinha)</option>
                <option value="quad_round">Redondos Quádruplos</option>
                <option value="triple_bars">Barras Triplas</option>
                <option value="round_classic">Redondos Clássicos</option>
                <option value="hex_aggro">Angulares Hex</option>
              </select>
            </label>

            <label class="form-field">
              <span>Grelha / Para-Choques</span>
              <select id="designGrille">
                <option value="splitter_wide">Splitter Desportivo</option>
                <option value="ev_clean">Frente Limpa Elétrica</option>
                <option value="intercooler">Abertura Intercooler / Carrinha</option>
                <option value="raptor_bold">Frente Robusta 4x4</option>
                <option value="panamericana">Vertical Clássica / Van</option>
                <option value="hex_aggro">Colmeia Hexagonal</option>
                <option value="split_kidney">Duplo Rim Desportivo</option>
                <option value="oval_mouth">Boca Oval Clássica</option>
                <option value="muscle_inset">Grelha Embutida Muscle</option>
              </select>
            </label>

            <label class="form-field">
              <span>Jantes</span>
              <select id="designSpokeStyle">
                <option value="twin_5">5 Raios Duplos</option>
                <option value="5_spoke_star">Estrela 5 Raios</option>
                <option value="multi_mesh">Multi-Raios / Utilitário</option>
                <option value="offroad_beadlock">Off-Road Beadlock</option>
                <option value="wire_classic">Raios Clássicos</option>
                <option value="deep_dish">Deep Dish</option>
                <option value="aero_disc">Disco Aerodinâmico</option>
              </select>
            </label>

            <label class="form-field">
              <span>Aileron / Tejadilho</span>
              <select id="designSpoiler">
                <option value="none">Nenhum / Limpo</option>
                <option value="roof_rack">Barras de Tejadilho (Carrinha/SUV)</option>
                <option value="roof_rally">Aileron de Tejadilho</option>
                <option value="lip">Lip Traseiro Discreto</option>
                <option value="ducktail">Ducktail Clássico</option>
                <option value="gt_wing">Asa GT Desportiva</option>
                <option value="swan_neck">Asa Pescoço de Cisne</option>
                <option value="active_wing">Asa Ativa</option>
                <option value="whale_tail">Whale Tail</option>
              </select>
            </label>

            <label class="form-field">
              <span>Entradas de Ar</span>
              <select id="designIntake">
                <option value="none">Limpo (Sem Entradas)</option>
                <option value="side_channel">Canais Laterais</option>
                <option value="c_blade">Lâmina Lateral em C</option>
                <option value="hood_vents">Grelhas no Capot</option>
                <option value="hood_scoop">Scoop no Capot</option>
                <option value="roof_scoop">Scoop no Tejadilho</option>
                <option value="side_gills">Guelras Clássicas</option>
              </select>
            </label>

            <label class="form-field">
              <span>Escapes</span>
              <select id="designExhaust">
                <option value="quad_round">Quádruplo Redondo</option>
                <option value="none_ev">Sem Escape (Elétrico)</option>
                <option value="dual_left">Duplo Esquerdo (Carrinha/Hatch)</option>
                <option value="side_pipes">Laterais</option>
                <option value="center_dual">Duplo Central</option>
                <option value="single_cannon">Canhão Único</option>
              </select>
            </label>

            <label class="form-field">
              <span>Portas</span>
              <select id="newCarDoorType">
                <option value="standard">Normais</option>
                <option value="scissor">Tesoura / Diédricas</option>
                <option value="gullwing">Asa de Gaivota</option>
              </select>
            </label>

            <label class="form-field">
              <span>Pinças Travão</span>
              <input id="designCaliperColor" type="color" value="#ef4444" />
            </label>

            <label class="form-field">
              <span>Cor das Faixas</span>
              <input id="designStripeColor" type="color" value="#ffffff" />
            </label>
          </div>

          <div class="check-row">
            <label class="check-pill"><input id="designHasStripes" type="checkbox" /> Faixas Desportivas</label>
            <label class="check-pill"><input id="designHasSpareTire" type="checkbox" /> Pneu Suplente Traseiro</label>
            <label class="check-pill"><input id="designHasPopups" type="checkbox" /> Faróis Escamoteáveis</label>
            <label class="check-pill"><input id="designHasRollcage" type="checkbox" /> Rollcage</label>
          </div>
        </div>

        <div class="designer-section">
          <h3>4. Ficha Técnica, Base de Dados &amp; .GLB</h3>
          <div class="form-grid">
            <label class="form-field full-span">
              <span>Modelo 3D Real (.glb) — Opcional</span>
              <input id="newCarGlbInput" type="file" accept=".glb" />
              <small class="field-hint">Opcional: sobrepõe o modelo procedural por um .glb externo.</small>
            </label>

            <label class="form-field">
              <span>Marca (opcional)</span>
              <input id="newCarBrand" type="text" maxlength="60" placeholder="Vazio = Protótipo" />
            </label>

            <label class="form-field">
              <span>Modelo / Nome (opcional)</span>
              <input id="newCarModel" type="text" maxlength="80" placeholder="Vazio = Veículo Sem Nome" />
            </label>

            <label class="form-field">
              <span>Ano</span>
              <input id="newCarYear" type="number" min="1900" max="2035" value="2025" />
            </label>

            <label class="form-field">
              <span>Categoria</span>
              <select id="newCarCategory">
                <option value="Superdesportivo" selected>Superdesportivo</option>
                <option value="Hipercarro">Hipercarro</option>
                <option value="Desportivo">Desportivo</option>
                <option value="Carrinha / Van">Carrinha / Van</option>
                <option value="Carrinha Familiar">Carrinha Familiar</option>
                <option value="SUV &amp; 4x4">SUV &amp; 4x4</option>
                <option value="Pick-up">Pick-up</option>
                <option value="Citadino">Citadino</option>
                <option value="Muscle Car">Muscle Car</option>
                <option value="Clássico">Clássico</option>
                <option value="Elétrico">Elétrico</option>
                <option value="Sedan &amp; Rally">Sedan &amp; Rally</option>
              </select>
            </label>

            <label class="form-field">
              <span>Motorização</span>
              <input id="newCarEngine" type="text" maxlength="80" placeholder="Ex: 2.0 TDI / V8 / Elétrico" value="Motor Personalizado" />
            </label>

            <label class="form-field">
              <span>Potência (cv)</span>
              <input id="newCarHp" type="number" min="20" max="10000" value="420" />
            </label>

            <label class="form-field">
              <span>Vel. Máxima (km/h)</span>
              <input id="newCarSpeed" type="number" min="40" max="700" value="260" />
            </label>

            <label class="form-field">
              <span>0–100 km/h (s)</span>
              <input id="newCarAccel" type="number" min="0.8" max="30" step="0.1" value="4.8" />
            </label>

            <label class="form-field">
              <span>Peso (kg)</span>
              <input id="newCarWeight" type="number" min="300" max="8000" value="1650" />
            </label>

            <label class="form-field">
              <span>Tração</span>
              <select id="newCarDrivetrain">
                <option value="RWD">RWD</option>
                <option value="AWD" selected>AWD</option>
                <option value="FWD">FWD</option>
              </select>
            </label>

            <label class="form-field full-span">
              <span>Descrição (opcional)</span>
              <textarea id="newCarDesc" rows="2" placeholder="Notas sobre o projeto, carrinha ou carro..."></textarea>
            </label>
          </div>
        </div>

        <p id="createCarStatus" class="action-status" hidden></p>

        <div class="modal-actions">
          <button type="button" class="action-btn" data-close="createCarModal">Cancelar</button>
          <button id="submitCreateCarBtn" type="submit" class="action-btn primary">Guardar na Base de Dados</button>
        </div>
      </form>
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
window.__STYLE_TEMPLATES__ = __STYLE_TEMPLATES_JSON__;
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
        .replace("__STYLE_TEMPLATES_JSON__", templates_json)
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

        if path == "/api/models":
            self._handle_list_models()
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
        if parsed.path.startswith("/api/models/"):
            car_id = unquote(parsed.path.removeprefix("/api/models/")).strip("/")
            self._handle_post_model(car_id, parsed.query)
            return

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

    def do_PUT(self) -> None:
        parsed = urlparse(self.path)
        if not parsed.path.startswith("/api/cars/"):
            self._send_error_json("Endpoint não encontrado.", HTTPStatus.NOT_FOUND)
            return
        car_id = unquote(parsed.path.removeprefix("/api/cars/")).strip("/")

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
        self._handle_update_car(car_id, body)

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
        if re.fullmatch(r"[a-z0-9-]+", car_id) and MODELS_DIR.is_dir():
            for ext in (".glb", ".gltf", ".json"):
                candidate = MODELS_DIR / f"{car_id}{ext}"
                if candidate.is_file():
                    candidate.unlink()
        self._send_json({"deleted": car_id})

    def _handle_list_models(self) -> None:
        with get_conn() as conn:
            rows = conn.execute("SELECT id FROM cars").fetchall()
        models = _scan_car_models([{"id": r["id"]} for r in rows])
        self._send_json({"models": models})

    def _handle_post_model(self, car_id: str, query_str: str) -> None:
        if not re.fullmatch(r"[a-z0-9-]+", car_id):
            self._send_error_json("ID de veículo inválido.", HTTPStatus.BAD_REQUEST)
            return

        with get_conn() as conn:
            row = conn.execute("SELECT id FROM cars WHERE id = ?", (car_id,)).fetchone()
        if row is None:
            self._send_error_json("Carro não encontrado na base de dados.", HTTPStatus.NOT_FOUND)
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_error_json("Content-Length inválido.", HTTPStatus.BAD_REQUEST)
            return

        ctype = (self.headers.get("Content-Type") or "").lower()
        MODELS_DIR.mkdir(parents=True, exist_ok=True)
        sidecar_path = MODELS_DIR / f"{car_id}.json"

        # Atualização de metadados / rotação JSON sem reenviar o binário .glb
        if "application/json" in ctype:
            if length <= 0 or length > 32_768:
                self._send_error_json("Payload JSON inválido.", HTTPStatus.BAD_REQUEST)
                return
            try:
                patch = json.loads(self.rfile.read(length).decode("utf-8"))
            except json.JSONDecodeError:
                self._send_error_json("JSON inválido.", HTTPStatus.BAD_REQUEST)
                return
            if not isinstance(patch, dict):
                self._send_error_json("Objeto JSON esperado.", HTTPStatus.BAD_REQUEST)
                return
            existing: dict[str, object] = {}
            if sidecar_path.is_file():
                try:
                    loaded = json.loads(sidecar_path.read_text(encoding="utf-8"))
                    if isinstance(loaded, dict):
                        existing = loaded
                except Exception:
                    existing = {}
            for key in ("rotationY", "scale", "offsetY", "author", "license", "source", "paintMaterials"):
                if key in patch:
                    existing[key] = patch[key]
            sidecar_path.write_text(json.dumps(existing, ensure_ascii=False, indent=2), encoding="utf-8")
            models = _scan_car_models([{"id": car_id}])
            self._send_json({"id": car_id, "model": models.get(car_id)})
            return

        if length < 12 or length > MAX_GLB_UPLOAD_BYTES:
            self._send_error_json("Tamanho de ficheiro .glb inválido (máx. 120 MB).", HTTPStatus.BAD_REQUEST)
            return

        raw = self.rfile.read(length)
        if len(raw) < 12 or raw[:4] != b"glTF":
            self._send_error_json("O ficheiro enviado não é um binário GLB (glTF 2.0) válido.", HTTPStatus.BAD_REQUEST)
            return
        version = struct.unpack("<I", raw[4:8])[0]
        if version != 2:
            self._send_error_json("Apenas ficheiros GLB versão 2 são suportados.", HTTPStatus.BAD_REQUEST)
            return

        target_glb = MODELS_DIR / f"{car_id}.glb"
        target_glb.write_bytes(raw)
        params = parse_qs(query_str)
        if "rotationY" in params:
            try:
                rot = float(params["rotationY"][0])
                sidecar_path.write_text(json.dumps({"rotationY": rot}, ensure_ascii=False, indent=2), encoding="utf-8")
            except (TypeError, ValueError):
                pass
        models = _scan_car_models([{"id": car_id}])
        self._send_json({"id": car_id, "model": models.get(car_id)}, status=HTTPStatus.CREATED)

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
                    COALESCE(MAX(horsepower), 1000) AS max_hp,
                    COALESCE(MIN(year), 1960) AS min_year,
                    COALESCE(MAX(year), 2025) AS max_year,
                    COALESCE(MAX(top_speed_kmh), 350) AS max_speed,
                    COALESCE(MIN(zero_to_100), 2.0) AS best_accel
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

    def _build_geometry_from_payload(self, data: dict) -> dict:
        geo_in = data.get("geometry") if isinstance(data.get("geometry"), dict) else {}

        def _get(key: str, fallback: object = None) -> object:
            return geo_in.get(key) if key in geo_in and geo_in.get(key) is not None else data.get(key, fallback)

        body_style = str(_get("body_style", "wedge_supercar") or "wedge_supercar")
        if body_style not in STYLE_TEMPLATES:
            body_style = "wedge_supercar"
        g = dict(STYLE_TEMPLATES[body_style])
        g["body_style"] = body_style

        def _clamp_float(key: str, lo: float, hi: float) -> float:
            raw = _get(key, g.get(key, lo))
            return max(lo, min(hi, float(raw)))

        g["length"] = round(_clamp_float("length", 2.9, 7.2), 2)
        g["width"] = round(_clamp_float("width", 1.40, 2.50), 2)
        g["height"] = round(_clamp_float("height", 1.00, 3.00), 2)
        g["ground_clearance"] = round(_clamp_float("ground_clearance", 0.06, 0.45), 2)
        g["front_overhang"] = round(_clamp_float("front_overhang", 0.55, g["length"] * 0.28), 2)
        g["rear_overhang"] = round(_clamp_float("rear_overhang", 0.55, g["length"] * 0.30), 2)
        if g["length"] - g["front_overhang"] - g["rear_overhang"] < 1.85:
            ratio = (g["length"] - 1.90) / max(0.01, g["front_overhang"] + g["rear_overhang"])
            g["front_overhang"] = round(max(0.45, g["front_overhang"] * ratio), 2)
            g["rear_overhang"] = round(max(0.45, g["rear_overhang"] * ratio), 2)

        g["nose_height"] = round(min(g["height"] - 0.16, _clamp_float("nose_height", 0.30, 1.80)), 2)
        g["hood_height"] = round(max(g["nose_height"], min(g["height"] - 0.12, _clamp_float("hood_height", 0.36, 2.00))), 2)
        g["beltline_height"] = round(max(g["hood_height"], min(g["height"] - 0.08, _clamp_float("beltline_height", 0.50, 2.20))), 2)
        g["rear_deck_height"] = round(max(g["hood_height"], min(g["height"] - 0.06, _clamp_float("rear_deck_height", 0.50, 2.30))), 2)
        g["cabin_end"] = round(_clamp_float("cabin_end", 0.02, 0.45), 2)
        g["cabin_start"] = round(max(g["cabin_end"] + 0.10, _clamp_float("cabin_start", 0.36, 0.82)), 2)
        g["cabin_width_ratio"] = round(_clamp_float("cabin_width_ratio", 0.62, 0.94), 2)
        g["wheel_radius"] = round(min(g["height"] * 0.38, _clamp_float("wheel_radius", 0.25, 0.52)), 2)
        g["wheel_width"] = round(_clamp_float("wheel_width", 0.18, 0.42), 2)

        for str_key in (
            "spoke_style",
            "spoiler_type",
            "headlight_style",
            "taillight_style",
            "grille_style",
            "exhaust_style",
            "intake_style",
            "roof_type",
            "door_type",
        ):
            val = _get(str_key)
            if val is not None and str(val).strip():
                g[str_key] = str(val).strip()

        for bool_key in ("has_popups", "has_stripes", "has_rollcage", "has_spare_tire"):
            val = _get(bool_key)
            if val is not None:
                g[bool_key] = bool(val)
            else:
                g[bool_key] = bool(g.get(bool_key, False))

        g["stripe_color"] = str(_get("stripe_color", g.get("stripe_color", "#ffffff")) or "#ffffff")
        return g

    def _build_vehicle_record(self, data: dict, car_id: str, idx: int = 1) -> dict:
        raw_brand = str(data.get("brand") or "").strip()
        raw_model = str(data.get("model") or "").strip()
        brand = raw_brand or "Protótipo"
        base_model = raw_model or "Veículo Sem Nome"
        display_model = f"{base_model} #{idx - 1}" if (not raw_model and idx > 2) else base_model
        category = str(data.get("category") or "Superdesportivo").strip() or "Superdesportivo"
        engine = str(data.get("engine") or "Motor Personalizado").strip() or "Motor Personalizado"

        def _num_val(key: str, default: float | int):
            val = data.get(key)
            if val is None or (isinstance(val, str) and not val.strip()):
                return default
            return val

        year = max(1900, min(2035, int(_num_val("year", 2025))))
        horsepower = max(20, min(10000, int(_num_val("horsepower", 420))))
        torque_nm = max(20, int(_num_val("torque_nm", round(horsepower * 1.1))))
        zero_to_100 = max(0.5, float(_num_val("zero_to_100", 4.5)))
        top_speed_kmh = max(40, int(_num_val("top_speed_kmh", 260)))
        weight_kg = max(200, int(_num_val("weight_kg", 1600)))
        price_eur = max(1000, int(_num_val("price_eur", 85000)))

        template = self._build_geometry_from_payload(data)
        default_color = str(data.get("default_color") or "#0e579b")
        paint_finish = str(data.get("paint_finish") or "metallic")
        caliper_color = str(data.get("caliper_color") or "#ef4444")
        interior_color = str(data.get("interior_color") or "#1e2026")
        palette = [
            {"name": "Cor Principal", "hex": default_color, "finish": paint_finish},
            {"name": "Preto Carbono", "hex": "#181a20", "finish": "metallic"},
            {"name": "Branco Pérola", "hex": "#f1f4f8", "finish": "pearl"},
        ]

        return {
            "id": car_id,
            "brand": brand,
            "model": display_model,
            "year": year,
            "category": category,
            "country": str(data.get("country") or "Personalizado").strip(),
            "engine": engine,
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
                or f"Projeto personalizado {brand} {display_model} ({year}) na base de dados Auto3D."
            ).strip(),
            "default_color": default_color,
            "paint_finish": paint_finish,
            "palette_json": json.dumps(palette, ensure_ascii=False),
            "interior_color": interior_color,
            "caliper_color": caliper_color,
            "geometry_json": json.dumps(template, ensure_ascii=False),
            "is_custom": 1,
        }

    def _handle_create_car(self, data: dict) -> None:
        if not isinstance(data, dict):
            self._send_error_json("Objeto JSON inválido.", HTTPStatus.BAD_REQUEST)
            return

        brand_hint = str(data.get("brand") or "").strip() or "Protótipo"
        model_hint = str(data.get("model") or "").strip() or "Veículo Sem Nome"
        try:
            year_hint = int(data.get("year") or 2025)
        except (TypeError, ValueError):
            self._send_error_json("Valores numéricos inválidos.", HTTPStatus.BAD_REQUEST)
            return

        base_id = slugify(f"{brand_hint}-{model_hint}-{year_hint}")
        car_id = base_id
        with get_conn() as conn:
            idx = 2
            while conn.execute("SELECT 1 FROM cars WHERE id = ?", (car_id,)).fetchone() is not None:
                car_id = f"{base_id}-{idx}"
                idx += 1

            try:
                record = self._build_vehicle_record(data, car_id, idx=idx)
            except (TypeError, ValueError):
                self._send_error_json("Valores numéricos inválidos.", HTTPStatus.BAD_REQUEST)
                return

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

    def _handle_update_car(self, car_id: str, data: dict) -> None:
        if not isinstance(data, dict):
            self._send_error_json("Objeto JSON inválido.", HTTPStatus.BAD_REQUEST)
            return

        with get_conn() as conn:
            existing = conn.execute("SELECT * FROM cars WHERE id = ?", (car_id,)).fetchone()
            if existing is None:
                self._send_error_json("Veículo não encontrado.", HTTPStatus.NOT_FOUND)
                return

            try:
                record = self._build_vehicle_record(data, car_id, idx=1)
            except (TypeError, ValueError):
                self._send_error_json("Valores numéricos inválidos.", HTTPStatus.BAD_REQUEST)
                return

            conn.execute(
                """
                UPDATE cars SET
                    brand = :brand,
                    model = :model,
                    year = :year,
                    category = :category,
                    country = :country,
                    engine = :engine,
                    horsepower = :horsepower,
                    torque_nm = :torque_nm,
                    zero_to_100 = :zero_to_100,
                    top_speed_kmh = :top_speed_kmh,
                    drivetrain = :drivetrain,
                    transmission = :transmission,
                    weight_kg = :weight_kg,
                    price_eur = :price_eur,
                    description = :description,
                    default_color = :default_color,
                    paint_finish = :paint_finish,
                    palette_json = :palette_json,
                    interior_color = :interior_color,
                    caliper_color = :caliper_color,
                    geometry_json = :geometry_json
                WHERE id = :id
                """,
                record,
            )
            conn.commit()
            row = conn.execute("SELECT * FROM cars WHERE id = ?", (car_id,)).fetchone()

        self._send_json(row_to_dict(row), status=HTTPStatus.OK)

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
    ensure_database()
    guardar_index_html()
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
