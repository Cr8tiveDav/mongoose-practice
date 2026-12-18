import { z } from 'zod';

export const createBookSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  author: z.string().min(1, { message: 'Author is required' }),
  pages: z
    .number()
    .int()
    .positive({ message: 'Pages must be a positive integer' }),
  rating: z
    .number()
    .min(0, { message: 'Rating must be at least 0' })
    .max(10, { message: 'Rating cannot exceed 10' })
    .optional(),
  genres: z.array(z.string().default([])),
});

export const updateBookSchema = createBookSchema.partial();

export const bookIdSchema = z.object({
  params: z.object({
    id: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/, { message: 'Invalid MongoDB ObjectID' }),
  }),
});
