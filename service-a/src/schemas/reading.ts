import { z } from 'zod';

export const readingInputSchema = z.object({
  sensor_id: z.string().min(1, 'sensor_id is required'),
  temperature: z.number(),
  humidity: z.number(),
});

export type ReadingInput = z.infer<typeof readingInputSchema>;

export const getReadingsQuerySchema = z.object({
  sensor_id: z.string().optional(),
  limit: z
    .string()
    .optional()
    .transform((val) => Math.min(Number(val ?? '100'), 1000)),
});

export type GetReadingsQuery = z.infer<typeof getReadingsQuerySchema>;

export interface AggregateRow {
  sensor_id: string;
  avg_temperature: number;
  avg_humidity: number;
  sample_count: number;
}
