"""Database schema initializer for Auto3D Showroom (starts empty by default)."""

from __future__ import annotations

import json
import sqlite3
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DB_PATH = BASE_DIR / "database" / "cars.db"
SQL_PATH = BASE_DIR / "database" / "cars.sql"

SCHEMA_SQL = """
DROP TABLE IF EXISTS cars;
CREATE TABLE cars (
    id TEXT PRIMARY KEY,
    brand TEXT NOT NULL,
    model TEXT NOT NULL,
    year INTEGER NOT NULL,
    category TEXT NOT NULL,
    country TEXT NOT NULL,
    engine TEXT NOT NULL,
    horsepower INTEGER NOT NULL,
    torque_nm INTEGER NOT NULL,
    zero_to_100 REAL NOT NULL,
    top_speed_kmh INTEGER NOT NULL,
    drivetrain TEXT NOT NULL,
    transmission TEXT NOT NULL,
    weight_kg INTEGER NOT NULL,
    price_eur INTEGER NOT NULL,
    description TEXT NOT NULL,
    default_color TEXT NOT NULL,
    paint_finish TEXT NOT NULL,
    palette_json TEXT NOT NULL,
    interior_color TEXT NOT NULL,
    caliper_color TEXT NOT NULL,
    geometry_json TEXT NOT NULL,
    is_custom INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX idx_cars_category ON cars(category);
CREATE INDEX idx_cars_brand ON cars(brand);
CREATE INDEX idx_cars_hp ON cars(horsepower);
"""


def init_db() -> int:
    """Create a fresh empty Auto3D Showroom SQLite database and schema dump."""
    DB_PATH.parent.mkdir(parents=True, exist_ok=True)
    if DB_PATH.exists():
        DB_PATH.unlink()

    conn = sqlite3.connect(DB_PATH)
    try:
        conn.executescript(SCHEMA_SQL)
        conn.commit()
        SQL_PATH.write_text("\n".join(conn.iterdump()) + "\n", encoding="utf-8")
    finally:
        conn.close()
    return 0


def get_cars_catalog() -> list[dict]:
    """Return all vehicles currently stored in SQLite (empty when freshly initialized)."""
    if not DB_PATH.exists():
        return []
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        rows = conn.execute("SELECT * FROM cars ORDER BY created_at DESC, horsepower DESC").fetchall()
    except sqlite3.Error:
        return []
    finally:
        conn.close()

    cars: list[dict] = []
    for r in rows:
        item = dict(r)
        item["palette"] = json.loads(item.pop("palette_json"))
        item["geometry"] = json.loads(item.pop("geometry_json"))
        cars.append(item)
    return cars


if __name__ == "__main__":
    count = init_db()
    print(f"Initialized empty database ({count} vehicles) at {DB_PATH}")
