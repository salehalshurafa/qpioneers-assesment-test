import { bookingsRouter } from "~/server/api/routers/bookings";
import { slotsRouter } from "~/server/api/routers/slots";
import { createCallerFactory, createTRPCRouter } from "~/server/api/trpc";
import { slots } from "../db/schema";
import { dbRouter } from "~/server/api/routers/db";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  bookings: bookingsRouter,
  slots: slotsRouter,
  dbss: dbRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(appRouter);
