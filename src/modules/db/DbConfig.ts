import { registerAs } from '@nestjs/config';

export const DbConfig = registerAs('database', () => ({
  url: process.env.DATBASE_URL,
}));
