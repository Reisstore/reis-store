import { PrismaClient } from '@prisma/client';
// Netlify DB (Neon) injeta NETLIFY_DATABASE_URL; fora dela usamos DATABASE_URL
const url = process.env.DATABASE_URL || process.env.NETLIFY_DATABASE_URL;
const g = globalThis as unknown as { prisma?: PrismaClient };
export const db = g.prisma ?? new PrismaClient(url ? { datasources: { db: { url } } } : undefined);
if (process.env.NODE_ENV !== 'production') g.prisma = db;
