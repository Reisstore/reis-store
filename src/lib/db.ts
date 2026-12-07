import { PrismaClient } from '@prisma/client';
// Netlify Database injeta NETLIFY_DB_URL; fora dela usamos DATABASE_URL
const url = process.env.DATABASE_URL || (process.env.NETLIFY_DB_URL || process.env.NETLIFY_DATABASE_URL);
if (url) { process.env.DATABASE_URL ||= url; process.env.DIRECT_URL ||= url; }
const g = globalThis as unknown as { prisma?: PrismaClient };
export const db = g.prisma ?? new PrismaClient(url ? { datasources: { db: { url } } } : undefined);
if (process.env.NODE_ENV !== 'production') g.prisma = db;
