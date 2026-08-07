import { z } from 'zod';

export const allocationSchema = z.object({
  body: z.object({
    examIds: z.array(z.string()).min(1, 'Select at least one exam for seating allocation'),
    roomIds: z.array(z.string()).min(1, 'Select at least one hall/room for seating allocation'),
    antiCheatingLevel: z.enum(['Strict', 'Moderate', 'Standard']).optional(),
  }),
});
