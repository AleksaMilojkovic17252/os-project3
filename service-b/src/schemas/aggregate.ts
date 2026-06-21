import { z } from 'zod';

export const getAggregatesQuerySchema = z.object({
  sensor_id: z.string().optional(),
  limit: z
    .string()
    .optional()
    .transform((val) => Math.min(Number(val ?? '100'), 1000)),
});

export type GetAggregatesQuery = z.infer<typeof getAggregatesQuerySchema>;
