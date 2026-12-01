"""Auto3D Showroom HTTP + SQLite REST API server."""

from __future__ import annotations

import argparse
import json
import mimetypes
import re
import sqlite3
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlparse

from database.seed_db import DB_PATH, init_db

BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = BASE_DIR / "public"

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


class ShowroomHandler(BaseHTTPRequestHandler):
    server_version = "Auto3DShowroom/1.0"

    def log_message(self, format: str, *args) -> None:
        # Keep terminal clean while still logging errors/requests concisely
        super().log_message(format, *args)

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

        target = (PUBLIC_DIR / clean).resolve()
        if not str(target).startswith(str(PUBLIC_DIR.resolve())) or not target.is_file():
            self.send_error(HTTPStatus.NOT_FOUND, "Ficheiro não encontrado")
            return

        mime, _ = mimetypes.guess_type(str(target))
        if target.suffix == ".js":
            mime = "application/javascript; charset=utf-8"
        elif target.suffix == ".css":
            mime = "text/css; charset=utf-8"
        elif target.suffix == ".html":
            mime = "text/html; charset=utf-8"
        elif target.suffix == ".json":
            mime = "application/json; charset=utf-8"

        data = target.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", mime or "application/octet-stream")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)


def ensure_database() -> None:
    if not DB_PATH.exists():
        init_db()


def main() -> None:
    parser = argparse.ArgumentParser(description="Auto3D Showroom Server")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8080)
    args = parser.parse_args()

    ensure_database()
    httpd = ThreadingHTTPServer((args.host, args.port), ShowroomHandler)
    print(f"Auto3D Showroom ativo em http://{args.host}:{args.port}", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor encerrado.")
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
