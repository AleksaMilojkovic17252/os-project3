import { publishAggregate } from '../broker/publisher';
import { pool } from '../db/pool';
import { AggregateRow } from '../schemas/reading';

export function startAggregationLoop(): void {
  setInterval(async () => {
    try {
      const { rows } = await pool.query<AggregateRow>(`
        SELECT sensor_id,
            AVG(temperature) AS avg_temperature,
            AVG(humidity) AS avg_humidity,
            COUNT(*) AS sample_count
        FROM readings
        WHERE recorded_at > now() - interval '1 minute'
        GROUP BY sensor_id
      `);
      for (const r of rows) {
        publishAggregate({
          sensor_id: r.sensor_id,
          avg_temperature: Number(r.avg_temperature),
          avg_humidity: Number(r.avg_humidity),
          sample_count: Number(r.sample_count),
          window_end: new Date().toISOString(),
        });
      }
      if (rows.length) console.log(`Published ${rows.length} aggregate(s)`);
    } catch (e) {
      console.error('Aggregation error', (e as Error).message);
    }
  }, 15000);
}
