CREATE TABLE IF NOT EXISTS readings (
  id           SERIAL PRIMARY KEY,
  sensor_id    TEXT NOT NULL,
  temperature  DOUBLE PRECISION NOT NULL,
  humidity     DOUBLE PRECISION NOT NULL,
  recorded_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_readings_sensor
  ON readings (sensor_id, recorded_at DESC);