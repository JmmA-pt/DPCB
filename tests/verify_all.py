"""End-to-end verification tests for Auto3D Showroom Python builder, HTML output, DB, and API."""

from __future__ import annotations

import json
import re
import sqlite3
import struct
import sys
import threading
import urllib.error
import urllib.request
from http.server import ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app import MODELS_DIR, ShowroomHandler, ensure_database, get_cars_catalog, guardar_index_html


def test_standalone_html_build() -> None:
    index_path = guardar_index_html()
    html = index_path.read_text(encoding="utf-8")
    page_404 = (ROOT / "404.html").read_text(encoding="utf-8")

    # Verify zero external CDN / public folder runtime dependencies
    assert "cdn.jsdelivr.net" not in html, "Unexpected external CDN URL in standalone index.html"
    assert '<script type="importmap">' not in html, "importmap should not exist in self-contained HTML"
    assert 'src="/js/' not in html and 'href="/css/' not in html

    # Verify all DOM element IDs referenced in app controller exist in HTML
    html_ids = set(re.findall(r'id=["\']([^"\']+)["\']', html))
    js_ids = set(re.findall(r'getElementById\(["\']([^"\']+)["\']\)', html))
    # Exclude dynamic lookups or non-static IDs created conditionally if any
    dynamic_safe = {"autopsySvgModal"}
    missing = (js_ids - html_ids) - dynamic_safe
    assert not missing, f"Missing DOM IDs referenced in generated HTML JS: {missing}"

    assert "openAddModalBtn" not in html and "openCompareBtn" not in html
    assert "autopsyOpacitySlider" not in html and "toggleEngineRunBtn" not in html

    # Verify bundled offline Three.js + realism shaders + garage studio + models + autopsy
    for token in [
        "const THREE = (function ()",
        "const OrbitControls = (function (THREE)",
        "const RoomEnvironment = (function (THREE)",
        "const BufferGeometryUtils = (function (THREE)",
        "const GLTFLoader = (function (THREE)",
        "window.__EMBEDDED_CARS__",
        "window.__CAR_MODELS__",
        "window.DkmRealism",
        "window.__studioBg",
        "window.__perfMode",
        "dkm-garage-bay",
        "buildAutomotiveSoftboxEnv",
        "buildCarModel",
        "applyPaintFinish",
        "buildAutopsyInternals",
        "updateKinematics",
        "renderAutopsySvg",
        "bp-hatch",
    ]:
        assert token in html, f"Expected symbol/marker missing from index.html: {token}"

    assert "Voltar ao Showroom" in page_404
    print(f"[PASS] Standalone HTML + 404 build verified ({len(html)} bytes, {len(js_ids)} DOM IDs).")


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

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    m = re.search(r"window\.__EMBEDDED_CARS__ = (\[[\s\S]*?\]);", html)
    assert m, "Embedded cars JSON array missing from index.html"
    embedded = json.loads(m.group(1).replace("<\\/", "</"))
    assert len(embedded) == 58, f"Expected 58 embedded cars, found {len(embedded)}"
    print("[PASS] All 58 cars passed SQLite + embedded HTML schema and 3D proportion checks.")


def test_api_and_static() -> None:
    srv = ThreadingHTTPServer(("127.0.0.1", 0), ShowroomHandler)
    port = srv.server_address[1]
    thread = threading.Thread(target=srv.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{port}"

    try:
        for path in ["/", "/index.html", "/404.html"]:
            with urllib.request.urlopen(base + path) as resp:
                assert resp.status == 200, f"Static route failed: {path}"

        try:
            urllib.request.urlopen(base + "/non-existent-route")
            raise AssertionError("Expected 404 on unknown route")
        except urllib.error.HTTPError as err:
            assert err.code == 404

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

        print("[PASS] HTTP static routes (/ , /index.html, /404.html) + REST API CRUD verified cleanly.")
    finally:
        srv.shutdown()
        srv.server_close()


def test_real_models_discovery_and_serving() -> None:
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    cars = get_cars_catalog()
    target_id = next(
        (
            c["id"]
            for c in cars
            if not (MODELS_DIR / f"{c['id']}.glb").exists()
            and not (MODELS_DIR / f"{c['id']}.gltf").exists()
            and not (MODELS_DIR / c["id"]).exists()
        ),
        None,
    )
    assert target_id is not None, "Could not find an unused car id for temporary GLB test"

    test_glb = MODELS_DIR / f"{target_id}.glb"
    json_bytes = b'{"asset":{"version":"2.0"},"scenes":[{"nodes":[]}],"scene":0}'
    pad_len = (-len(json_bytes)) % 4
    json_padded = json_bytes + (b" " * pad_len)
    total_len = 12 + 8 + len(json_padded)
    glb_payload = (
        struct.pack("<4sII", b"glTF", 2, total_len)
        + struct.pack("<II", len(json_padded), 0x4E4F534A)
        + json_padded
    )

    srv: ThreadingHTTPServer | None = None
    try:
        test_glb.write_bytes(glb_payload)
        index_path = guardar_index_html()
        html = index_path.read_text(encoding="utf-8")

        m = re.search(r"window\.__CAR_MODELS__\s*=\s*(\{[\s\S]*?\});", html)
        assert m, "window.__CAR_MODELS__ missing from index.html"
        car_models = json.loads(m.group(1).replace("<\\/", "</"))
        assert target_id in car_models, f"{target_id} missing from __CAR_MODELS__"
        expected_url = f"models/{target_id}.glb"
        assert car_models[target_id]["url"] == expected_url, car_models[target_id]

        srv = ThreadingHTTPServer(("127.0.0.1", 0), ShowroomHandler)
        port = srv.server_address[1]
        thread = threading.Thread(target=srv.serve_forever, daemon=True)
        thread.start()
        base = f"http://127.0.0.1:{port}"

        with urllib.request.urlopen(f"{base}/{expected_url}") as resp:
            assert resp.status == 200
            ctype = resp.headers.get("Content-Type", "")
            assert "model/gltf-binary" in ctype, f"Unexpected Content-Type: {ctype}"
            body = resp.read()
            assert body == glb_payload

        for forbidden_path in ("/models/../app.py", "/models/..%2Fapp.py", "/models/foo.py"):
            try:
                urllib.request.urlopen(f"{base}{forbidden_path}")
                raise AssertionError(f"Expected 404 on forbidden path: {forbidden_path}")
            except urllib.error.HTTPError as err:
                assert err.code == 404, f"Expected 404 on {forbidden_path}, got {err.code}"

        print(f"[PASS] Real glTF/GLB discovery & static serving verified cleanly ({expected_url}).")
    finally:
        if srv is not None:
            srv.shutdown()
            srv.server_close()
        if test_glb.exists():
            test_glb.unlink()
        guardar_index_html()


if __name__ == "__main__":
    test_standalone_html_build()
    test_database_geometry()
    test_api_and_static()
    test_real_models_discovery_and_serving()
    print("ALL VERIFICATION CHECKS PASSED.")
