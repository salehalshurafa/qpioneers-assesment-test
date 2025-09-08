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

      const startOfDay = new Date(date);

      const endOfDay = new Date(startOfDay);
      endOfDay.setDate(endOfDay.getDate() + 1);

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
    const month = 8;

    const startDay = Math.max(now.getDate(), 1);
    const endDay = 30;

    const slotInserts = [];

    for (let day = startDay; day <= endDay; day++) {
      for (let hour = 9; hour <= 16; hour++) {
        const date = new Date(Date.UTC(year, month, day));
        const startTime = new Date(Date.UTC(year, month, day, hour - 3, 0, 0));
        const endTime = new Date(
          Date.UTC(year, month, day, hour - 3 + 1, 0, 0),
        );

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
