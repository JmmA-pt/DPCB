"""End-to-end verification tests for Auto3D Showroom database, API, and frontend bindings."""

from __future__ import annotations

import json
import re
import sqlite3
import sys
import threading
import urllib.request
from http.server import ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from server import ShowroomHandler, ensure_database


def test_frontend_bindings() -> None:
    html = (ROOT / "public" / "index.html").read_text(encoding="utf-8")
    app_js = (ROOT / "public" / "js" / "app.js").read_text(encoding="utf-8")
    car_js = (ROOT / "public" / "js" / "carBuilder.js").read_text(encoding="utf-8")
    dna_js = (ROOT / "public" / "js" / "carDesignDNA.js").read_text(encoding="utf-8")
    studio_js = (ROOT / "public" / "js" / "studio.js").read_text(encoding="utf-8")
    tex_js = (ROOT / "public" / "js" / "textures.js").read_text(encoding="utf-8")
    mesh_js = (ROOT / "public" / "js" / "meshKit.js").read_text(encoding="utf-8")
    autopsy3d_js = (ROOT / "public" / "js" / "autopsy3d.js").read_text(encoding="utf-8")
    autopsy_svg_js = (ROOT / "public" / "js" / "autopsySvg.js").read_text(encoding="utf-8")

    html_ids = set(re.findall(r'id=["\']([^"\']+)["\']', html))
    js_ids = set(re.findall(r'getElementById\(["\']([^"\']+)["\']\)', app_js))
    missing = js_ids - html_ids
    assert not missing, f"Missing DOM IDs referenced in app.js: {missing}"

    assert "openAddModalBtn" not in html and "openCompareBtn" not in html
    assert "autopsyOpacitySlider" not in html and "toggleEngineRunBtn" not in html
    assert "export function getCarDesignDNA" in dna_js
    assert "export function buildCarModel" in car_js
    assert "export function applyPaintFinish" in car_js
    assert "export function createStudioEnvironment" in studio_js
    assert "export function getAutomotiveTextures" in tex_js
    assert "export function createBevelBoxGeo" in mesh_js
    assert "export function createGearGeo" in mesh_js
    assert "export function createImpellerGroup" in mesh_js
    assert "export function buildAutopsyInternals" in autopsy3d_js
    assert "updateKinematics" in autopsy3d_js
    assert "updateKinematics" in app_js
    assert "export function renderAutopsySvg" in autopsy_svg_js
    assert "bp-hatch" in autopsy_svg_js
    print(f"[PASS] Frontend bindings verified ({len(js_ids)} DOM IDs + ES module exports).")


def test_database_geometry() -> None:
    ensure_database()
    conn = sqlite3.connect(ROOT / "database" / "cars.db")
    conn.row_factory = sqlite3.Row
    rows = conn.execute("SELECT * FROM cars").fetchall()
    conn.close()

    assert len(rows) == 58, f"Expected 58 cars, found {len(rows)}"

    for r in rows:
        g = json.loads(r["geometry_json"])
        palette = json.loads(r["palette_json"])
        assert len(palette) >= 1, f"Empty palette for {r['id']}"
        length, width, height = g["length"], g["width"], g["height"]
        wheelbase = length - g["front_overhang"] - g["rear_overhang"]
        assert wheelbase > 1.8, f"Wheelbase too small on {r['id']}: {wheelbase}"
        assert g["cabin_start"] > g["cabin_end"], f"Invalid cabin bounds on {r['id']}"
        assert g["wheel_radius"] * 2 < height * 0.85, f"Wheel too tall on {r['id']}"
        assert g["nose_height"] <= g["hood_height"] <= g["beltline_height"] < height, (
            f"Vertical profile error on {r['id']}"
        )

    fallback = json.loads((ROOT / "public" / "data" / "cars_fallback.json").read_text(encoding="utf-8"))
    assert len(fallback) == 58
    print("[PASS] All 58 cars passed SQLite schema, palette, and 3D geometry proportion checks.")


def test_api_and_static() -> None:
    srv = ThreadingHTTPServer(("127.0.0.1", 0), ShowroomHandler)
    port = srv.server_address[1]
    thread = threading.Thread(target=srv.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{port}"

    try:
        for path in [
            "/",
            "/css/styles.css",
            "/js/app.js",
            "/js/carDesignDNA.js",
            "/js/carBuilder.js",
            "/js/studio.js",
            "/js/textures.js",
            "/js/meshKit.js",
            "/js/autopsy3d.js",
            "/js/autopsySvg.js",
            "/data/cars_fallback.json",
        ]:
            with urllib.request.urlopen(base + path) as resp:
                assert resp.status == 200, f"Static route failed: {path}"

        with urllib.request.urlopen(base + "/api/health") as resp:
            health = json.loads(resp.read().decode())
            assert health == {"status": "ok", "count": 58}, health

        with urllib.request.urlopen(base + "/api/filters") as resp:
            filters = json.loads(resp.read().decode())
            assert len(filters["categories"]) == 8
            assert filters["stats"]["total"] == 58

        with urllib.request.urlopen(base + "/api/cars?category=Cl%C3%A1ssico") as resp:
            classics = json.loads(resp.read().decode())
            assert classics["count"] == 7

        # Test creating and deleting a custom car
        create_req = urllib.request.Request(
            base + "/api/cars",
            data=json.dumps(
                {
                    "brand": "Ferrari",
                    "model": "296 GTB Test",
                    "year": 2024,
                    "category": "Superdesportivo",
                    "engine": "3.0L V6 Twin-Turbo Híbrido",
                    "horsepower": 830,
                    "body_style": "wedge_supercar",
                    "door_type": "standard",
                }
            ).encode(),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(create_req) as resp:
            assert resp.status == 201
            created = json.loads(resp.read().decode())
            cid = created["id"]

        with urllib.request.urlopen(base + f"/api/cars/{cid}") as resp:
            assert resp.status == 200

        del_req = urllib.request.Request(base + f"/api/cars/{cid}", method="DELETE")
        with urllib.request.urlopen(del_req) as resp:
            assert resp.status == 200

        print("[PASS] HTTP static routes + REST API CRUD verified cleanly.")
    finally:
        srv.shutdown()
        srv.server_close()


if __name__ == "__main__":
    test_frontend_bindings()
    test_database_geometry()
    test_api_and_static()
    print("ALL VERIFICATION CHECKS PASSED.")
