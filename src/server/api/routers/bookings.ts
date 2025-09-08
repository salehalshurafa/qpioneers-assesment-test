import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";
import { bookings, slots, users } from "~/server/db/schema";
import { db } from "~/server/db";

import { and, eq } from "drizzle-orm";

/**
 * getAllBooings retrieves all bookings from the database. This function is meant
 * to be used only by the server. Users should not be able to call this function.
 * Therefore, it is not exposed via a tRPC procedure.
 * @returns All bookings in the database.
 */

function parse12HourTime(timeStr: string) {
  if (!timeStr) return { hours: 0, minutes: 0 };
  const [time, modifier] = timeStr.split(" ");
  if (time) {
    const [hoursStr, minutesStr] = time.split(":");
    let hours = Number(hoursStr);
    const minutes = Number(minutesStr);
    if (modifier) { 
      const mod = modifier.toUpperCase();
      if (mod === "PM" && hours < 12) hours += 12;
      if (mod === "AM" && hours === 12) hours = 0;
    }
    return { hours, minutes };
  }
  return { hours: 0, minutes: 0 };
}

export const bookingsRouter = createTRPCRouter({
  createBooking: protectedProcedure
    .input(z.object({ date: z.date(), time: z.string(), userId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = input.userId;

      
      const inputDate = input.date;
      const theDate = new Date(Date.UTC(
        inputDate.getFullYear(),
        inputDate.getMonth(),
        inputDate.getDate(),
      ));
     
      const { hours, minutes } = parse12HourTime(input.time);
      const bookingStartTime = new Date(input.date);
      bookingStartTime.setHours(hours, minutes, 0, 0);

      await db.transaction(async (t) => {
        const slot = await db
          .select()
          .from(slots)
          .where(
            and(
              eq(slots.date, theDate),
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

        const findUser = await db
        .select()
        .from(users)
        .where(
          eq(users.id, userId)
        )
        .limit(1)

        if (!findUser[0]) {
          throw new Error("There is no such user")
        }

        const bookingDate = new Date(slot[0].date);
        bookingDate.setHours(0, 0, 0, 0);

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
    }),
});