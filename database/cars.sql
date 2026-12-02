BEGIN TRANSACTION;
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
COMMIT;
