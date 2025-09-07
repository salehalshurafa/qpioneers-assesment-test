import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";
import { bookings, slots } from "~/server/db/schema";
import { db } from "~/server/db";

import { and, eq } from "drizzle-orm";

/**
 * getAllBooings retrieves all bookings from the database. This function is meant
 * to be used only by the server. Users should not be able to call this function.
 * Therefore, it is not exposed via a tRPC procedure.
 * @returns All bookings in the database.
 */
export async function getAllBooings() {
  return db.select().from(bookings);
}

export const bookingsRouter = createTRPCRouter({
  createBooking: protectedProcedure
    .input(z.object({ date: z.string(), time: z.string(), userId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = input.userId;

      const [hoursStr, minutesStr] = input.time.split(":");
      const hours = Number(hoursStr);
      const minutes = Number(minutesStr);
      const bookingStartTime = new Date(input.date);
      bookingStartTime.setHours(
        Number.isFinite(hours) ? hours : 0,
        Number.isFinite(minutes) ? minutes : 0,
        0,
        0,
      );

      await db.transaction(async (t) => {
        const slot = await db
          .select()
          .from(slots)
          .where(
            and(
              eq(slots.date, new Date(input.date)),
              eq(slots.startTime, bookingStartTime),
            ),
          )
          .for("update")
          .limit(1);

        if (!slot[0]) {
          throw new Error("Slot not found for the selected date and time");
        }

        const isSlotBooked = slot[0].isBooked;
        if (isSlotBooked) {
          throw new Error("Slot is already booked");
        }

        const bookingDate = new Date(slot[0].date);
        bookingDate.setHours(0, 0, 0, 0);

        const existingBooking = await db
          .select()
          .from(bookings)
          .where(
            and(
              eq(bookings.userId, userId),
              eq(bookings.bookingDate, bookingDate),
            ),
          );

        if (existingBooking) {
          throw new Error("You already have a booking on this day");
        }

        await db
          .insert(bookings)
          .values({
            id: crypto.randomUUID(),
            slotId: slot[0].id,
            userId,
            createdAt: new Date(),
            bookingDate,
          })
          .returning();

        await db
          .update(slots)
          .set({ isBooked: true })
          .where(eq(slots.id, slot[0].id))
          .returning();

        return "Booking created successfully";
      });

      //return newBooking;
    }),
});
// import { posts } from "~/server/db/schema";

// export const postRouter = createTRPCRouter({
//   hello: publicProcedure
//     .input(z.object({ text: z.string() }))
//     .query(({ input }) => {
//       return {
//         greeting: `Hello ${input.text}`,
//       };
//     }),

//   create: protectedProcedure
//     .input(z.object({ name: z.string().min(1) }))
//     .mutation(async ({ ctx, input }) => {
//       await ctx.db.insert(posts).values({
//         name: input.name,
//         createdById: ctx.session.user.id,
//       });
//     }),

//   getLatest: protectedProcedure.query(async ({ ctx }) => {
//     const post = await ctx.db.query.posts.findFirst({
//       orderBy: (posts, { desc }) => [desc(posts.createdAt)],
//     });

//     return post ?? null;
//   }),

//   getSecretMessage: protectedProcedure.query(() => {
//     return "you can now see this secret message!";
//   }),
// });
