// server/trpc/router/db.ts
import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";
import postgres from "postgres";
import { env } from "~/env";

export const dbRouter = createTRPCRouter({
  testConnection: publicProcedure.query(async () => {
    const sql = postgres(env.DATABASE_URL);
    const result = await sql`SELECT 1`;
    await sql.end();
    return result;
  }),
});
