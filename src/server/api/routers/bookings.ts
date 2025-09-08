/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";
import { bookings, slots, users } from "~/server/db/schema";
import { db } from "~/server/db";
import nodemailer from "nodemailer";
import { and, eq } from "drizzle-orm";
import process from "process";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_FROM,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
});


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

      let bookingDone: any = null;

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

        const booking = await db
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

        bookingDone = booking
      });

      if (bookingDone) {
        const userEmail = (await db
          .select()
          .from(users)
          .where(eq(users.id, userId))
          .limit(1)
        )[0]?.email;

        await transporter.sendMail({
          from: `"QPioneers Booking System <${process.env.EMAIL_FROM}>"`,
          to: userEmail,
          subject: "تأكيد الحجز",
          text: `تم تأكيد حجزك بتاريخ ${input.date.toDateString()} الساعة  ${input.time}.`,
          html: `
            <div style="
              font-family: Arial, sans-serif; 
              color: #333; 
              line-height: 1.5; 
              padding: 20px; 
              background-color: #f9f9f9; 
              border-radius: 8px;
              max-width: 600px;
              margin: auto;
            ">
              <h2 style="color: #4CAF50; text-align: center;">تأكيد الحجز</h2>
              <p style="font-size: 16px;" dir="rtl">
                مرحبًا! تم تأكيد حجزك بتاريخ 
                <strong>${input.date.toDateString()}</strong> 
                الساعة 
                <strong>${input.time}</strong>.
              </p>
              <p style="font-size: 14px; color: #555;" dir="rtl">
                شكراً لاستخدامك خدمتنا. نتطلع لرؤيتك في الموعد المحدد!
              </p>
            </div>
          `,
        })
      }

       return "Booking created successfully and confirmation email sent";
    }),
});