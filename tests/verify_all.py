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

from app import MODELS_DIR, STYLE_TEMPLATES, ShowroomHandler, ensure_database, guardar_index_html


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
    assert not re.search(r"(?m)^\s*function\s*\(", html), (
        "Malformed anonymous top-level function statement found in generated index.html"
    )

    # Verify bundled offline Three.js + realism shaders + garage studio + models + autopsy
    for token in [
        "const THREE = (function ()",
        "const OrbitControls = (function (THREE)",
        "const RoomEnvironment = (function (THREE)",
        "const BufferGeometryUtils = (function (THREE)",
        "const GLTFLoader = (function (THREE)",
        "openCreateCarBtn",
        "createCarModal",
        "createCarForm",
        "editDesignBtn",
        "attachGlbInput",
        "deleteCustomCarBtn",
        "designLength",
        "van_cargo",
        "van_passenger",
        "wagon_estate",
        "roof_rack",
        "clearActiveCarView",
        "window.__EMBEDDED_CARS__",
        "window.__CAR_MODELS__",
        "window.__STYLE_TEMPLATES__",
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

    assert len(rows) == 0, f"Expected empty initial DB (0 vehicles), found {len(rows)}"

    # Verify all 17 procedural body templates (cars, vans, wagons, pickups, SUVs)
    for style_name, g in STYLE_TEMPLATES.items():
        length, width, height = g["length"], g["width"], g["height"]
        wheelbase = length - g["front_overhang"] - g["rear_overhang"]
        assert wheelbase > 1.8, f"Wheelbase too small on {style_name}: {wheelbase}"
        assert g["cabin_start"] > g["cabin_end"], f"Invalid cabin bounds on {style_name}"
        assert g["wheel_radius"] * 2 < height * 0.85, f"Wheel too tall on {style_name}"
        assert g["nose_height"] <= g["hood_height"] <= g["beltline_height"] < height, (
            f"Vertical profile error on {style_name}"
        )

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    m = re.search(r"window\.__EMBEDDED_CARS__ = (\[[\s\S]*?\]);", html)
    assert m, "Embedded cars JSON array missing from index.html"
    embedded = json.loads(m.group(1).replace("<\\/", "</"))
    assert len(embedded) == 0, f"Expected 0 embedded vehicles initially, found {len(embedded)}"
    print(f"[PASS] Empty initial SQLite/HTML DB + {len(STYLE_TEMPLATES)} design templates verified cleanly.")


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
            assert health == {"status": "ok", "count": 0}, health

        with urllib.request.urlopen(base + "/api/filters") as resp:
            filters = json.loads(resp.read().decode())
            assert filters["categories"] == []
            assert filters["stats"]["total"] == 0
            assert filters["stats"]["max_hp"] >= 1000

        # Create & edit a custom Van ("Carrinha Furgão") with custom dimensions & parts
        create_van_req = urllib.request.Request(
            base + "/api/cars",
            data=json.dumps(
                {
                    "brand": "Auto3D",
                    "model": "Transit Custom Furgão",
                    "year": 2025,
                    "category": "Carrinha / Van",
                    "engine": "2.0 TDI",
                    "horsepower": 210,
                    "body_style": "van_cargo",
                    "geometry": {
                        "body_style": "van_cargo",
                        "length": 5.55,
                        "width": 2.08,
                        "height": 2.38,
                        "spoiler_type": "roof_rack",
                        "headlight_style": "quad_rect",
                    },
                }
            ).encode(),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        van_id = None
        try:
            with urllib.request.urlopen(create_van_req) as resp:
                assert resp.status == 201
                created = json.loads(resp.read().decode())
                van_id = created["id"]
                assert created["geometry"]["body_style"] == "van_cargo"
                assert created["geometry"]["height"] == 2.38
                assert created["geometry"]["spoiler_type"] == "roof_rack"

            with urllib.request.urlopen(base + f"/api/cars/{van_id}") as resp:
                assert resp.status == 200

            update_req = urllib.request.Request(
                base + f"/api/cars/{van_id}",
                data=json.dumps(
                    {
                        "brand": "Auto3D",
                        "model": "Transit Camper Pro",
                        "year": 2025,
                        "category": "Carrinha / Van",
                        "engine": "2.0 TDI",
                        "horsepower": 240,
                        "body_style": "van_passenger",
                        "geometry": {
                            "body_style": "van_passenger",
                            "length": 5.40,
                            "height": 2.15,
                            "has_spare_tire": True,
                        },
                    }
                ).encode(),
                headers={"Content-Type": "application/json"},
                method="PUT",
            )
            with urllib.request.urlopen(update_req) as resp:
                assert resp.status == 200
                updated = json.loads(resp.read().decode())
                assert updated["model"] == "Transit Camper Pro"
                assert updated["geometry"]["body_style"] == "van_passenger"
                assert updated["geometry"]["has_spare_tire"] is True
        finally:
            if van_id:
                urllib.request.urlopen(urllib.request.Request(base + f"/api/cars/{van_id}", method="DELETE")).close()

        # Test creating an unnamed ("sem nome") custom car + uploading a GLB + rotating + deleting cleanly
        unnamed_req = urllib.request.Request(
            base + "/api/cars",
            data=json.dumps({"brand": "", "model": "", "horsepower": 720, "body_style": "hypercar_aero"}).encode(),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        unnamed_id = None
        try:
            with urllib.request.urlopen(unnamed_req) as resp:
                assert resp.status == 201
                unnamed_car = json.loads(resp.read().decode())
                unnamed_id = unnamed_car["id"]
                assert unnamed_car["brand"] == "Protótipo", unnamed_car
                assert unnamed_car["model"] == "Veículo Sem Nome", unnamed_car
                assert unnamed_car["is_custom"] == 1

            json_bytes = b'{"asset":{"version":"2.0"},"scenes":[{"nodes":[]}],"scene":0}'
            json_padded = json_bytes + b" " * ((-len(json_bytes)) % 4)
            glb_bytes = (
                struct.pack("<4sII", b"glTF", 2, 12 + 8 + len(json_padded))
                + struct.pack("<II", len(json_padded), 0x4E4F534A)
                + json_padded
            )
            upload_req = urllib.request.Request(
                base + f"/api/models/{unnamed_id}",
                data=glb_bytes,
                headers={"Content-Type": "model/gltf-binary"},
                method="POST",
            )
            with urllib.request.urlopen(upload_req) as resp:
                assert resp.status == 201
                up_data = json.loads(resp.read().decode())
                assert up_data["model"]["url"] == f"models/{unnamed_id}.glb"

            rot_req = urllib.request.Request(
                base + f"/api/models/{unnamed_id}",
                data=json.dumps({"rotationY": 180}).encode(),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(rot_req) as resp:
                assert resp.status == 200
                rot_data = json.loads(resp.read().decode())
                assert rot_data["model"]["rotationY"] == 180

            with urllib.request.urlopen(base + "/api/models") as resp:
                assert resp.status == 200
                models_map = json.loads(resp.read().decode())["models"]
                assert unnamed_id in models_map and models_map[unnamed_id]["rotationY"] == 180
        finally:
            if unnamed_id:
                try:
                    urllib.request.urlopen(
                        urllib.request.Request(base + f"/api/cars/{unnamed_id}", method="DELETE")
                    ).close()
                except Exception:
                    pass
                assert not (MODELS_DIR / f"{unnamed_id}.glb").exists()
                assert not (MODELS_DIR / f"{unnamed_id}.json").exists()

        print("[PASS] HTTP static routes (/ , /index.html, /404.html) + REST API CRUD + custom GLB verified cleanly.")
    finally:
        srv.shutdown()
        srv.server_close()


def test_real_models_discovery_and_serving() -> None:
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    srv = ThreadingHTTPServer(("127.0.0.1", 0), ShowroomHandler)
    port = srv.server_address[1]
    thread = threading.Thread(target=srv.serve_forever, daemon=True)
    thread.start()
    base = f"http://127.0.0.1:{port}"

    json_bytes = b'{"asset":{"version":"2.0"},"scenes":[{"nodes":[]}],"scene":0}'
    pad_len = (-len(json_bytes)) % 4
    json_padded = json_bytes + (b" " * pad_len)
    total_len = 12 + 8 + len(json_padded)
    glb_payload = (
        struct.pack("<4sII", b"glTF", 2, total_len)
        + struct.pack("<II", len(json_padded), 0x4E4F534A)
        + json_padded
    )

    target_id = None
    test_glb = None
    try:
        create_req = urllib.request.Request(
            base + "/api/cars",
            data=json.dumps({"brand": "Test", "model": "GLB Discovery", "year": 2025}).encode(),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(create_req) as resp:
            assert resp.status == 201
            target_id = json.loads(resp.read().decode())["id"]

        test_glb = MODELS_DIR / f"{target_id}.glb"
        test_glb.write_bytes(glb_payload)
        index_path = guardar_index_html()
        html = index_path.read_text(encoding="utf-8")

        m = re.search(r"window\.__CAR_MODELS__\s*=\s*(\{[\s\S]*?\});", html)
        assert m, "window.__CAR_MODELS__ missing from index.html"
        car_models = json.loads(m.group(1).replace("<\\/", "</"))
        assert target_id in car_models, f"{target_id} missing from __CAR_MODELS__"
        expected_url = f"models/{target_id}.glb"
        assert car_models[target_id]["url"] == expected_url, car_models[target_id]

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
        if target_id:
            try:
                urllib.request.urlopen(
                    urllib.request.Request(base + f"/api/cars/{target_id}", method="DELETE")
                ).close()
            except Exception:
                pass
        srv.shutdown()
        srv.server_close()
        if test_glb is not None and test_glb.exists():
            test_glb.unlink()
        guardar_index_html()


if __name__ == "__main__":
    test_standalone_html_build()
    test_database_geometry()
    test_api_and_static()
    test_real_models_discovery_and_serving()
    print("ALL VERIFICATION CHECKS PASSED.")
