import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";
import { bookings, slots } from "~/server/db/schema";
import { db } from "~/server/db";

import { and, eq, gte, lt } from "drizzle-orm";

export const slotsRouter = createTRPCRouter({
  getSlots: publicProcedure
    .input(z.object({ date: z.date() }))
    .query(async ({ input }) => {
      
      const date = new Date(input.date);
      //date.setHours(0, 0, 0, 0);

      const startOfDay = new Date(date);
      //startOfDay.setHours(0, 0, 0, 0);

      const endOfDay = new Date(startOfDay);
      endOfDay.setDate(endOfDay.getDate() + 1); // next day

      const availableSlots = await db
        .select()
        .from(slots)
        .where(
          and(
            gte(slots.date, startOfDay),
            lt(slots.date, endOfDay),
            eq(slots.isBooked, false),
          ),
        )
        .orderBy(slots.startTime);

        const now = new Date();
        const filteredSlots = availableSlots.filter((slot) => {
          const slotTime = new Date(slot.startTime);
          return slotTime >= now;
        })

      return filteredSlots;
    }),

  populateSeptemberSlots: protectedProcedure.mutation(async () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = 8; // September (0-indexed)

    const startDay = Math.max(now.getDate(), 1); // start from today or 1
    const endDay = 30; // September has 30 days

    const slotInserts = [];

    for (let day = startDay; day <= endDay; day++) {
      for (let hour = 9; hour <= 16; hour++) {
        // 9AM to 5PM, last slot starts at 16
        const date = new Date(Date.UTC(year, month, day)); // date in UTC
        const startTime = new Date(Date.UTC(year, month, day, hour - 3, 0, 0)); // UTC+3 -> convert to UTC
        const endTime = new Date(
          Date.UTC(year, month, day, hour - 3 + 1, 0, 0),
        ); // 1 hour slots

        slotInserts.push({
          id: crypto.randomUUID(),
          date,
          startTime,
          endTime,
          duration: 60,
          isBooked: false,
        });
      }
    }

    await db.insert(slots).values(slotInserts);

    return { message: "September slots populated successfully!" };
  }),
});
