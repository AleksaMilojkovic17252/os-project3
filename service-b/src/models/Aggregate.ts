import { Schema, model, Document } from 'mongoose';

export interface AggregateDoc extends Document {
  sensor_id: string;
  avg_temperature: number;
  avg_humidity: number;
  sample_count: number;
  window_end: Date;
}

const aggregateSchema = new Schema<AggregateDoc>({
  sensor_id: { type: String, required: true },
  avg_temperature: { type: Number, required: true },
  avg_humidity: { type: Number, required: true },
  sample_count: { type: Number, required: true },
  window_end: { type: Date, required: true },
});

aggregateSchema.index({ sensor_id: 1, window_end: -1 });

export const Aggregate = model<AggregateDoc>('Aggregate', aggregateSchema);
