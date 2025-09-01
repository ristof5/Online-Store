// lib/prisma.ts
import { PrismaClient } from '../lib/generated/prisma'; // Sesuai custom output

declare global {
  var prisma: PrismaClient | undefined;
}

const db = global.prisma || new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalThis.prisma = db;

export default db;