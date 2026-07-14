import { z } from 'zod';

export const CreateShortURLSchema = z
  .object({
    originalUrl: z.url(),
  })
  .strict()
  .required();

export type CreateShortURLDto = z.infer<typeof CreateShortURLSchema>;
