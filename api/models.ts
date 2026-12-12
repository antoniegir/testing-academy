import type { z } from 'zod';
import type { PostSchema, UserSchema } from './schemas';

export type Post = z.infer<typeof PostSchema>;
export type User = z.infer<typeof UserSchema>;
