/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import localFont from "next/font/local";
import { type SlotObject } from "./availableTimes";
import type { Session } from "next-auth";
import { 
    MdOutlineAccessTime, 
    MdOutlineCalendarToday,
    MdOutlineAlternateEmail,
    MdOutlinePersonOutline,
    MdOutlineCheckCircle
} from "react-icons/md"
import { BiXCircle } from "react-icons/bi"
import { ImSpinner2 } from "react-icons/im"
import { api } from "~/trpc/react";
import { useState, useEffect } from "react";

const avenir_arabic = localFont({
  src: [
    {
      path: "../../public/fonts/alfont_com_AlFont_com_AvenirArabic-Medium.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-avenir-arabic",
});

export default function BookingConfirmationModal({date, time, session, closeHandler}: {date:Date|null|undefined, time:SlotObject|null|undefined, session:Session|undefined|null, closeHandler: () => void}){
   const [error, setError] = useState<any>("");
   const [errorArabic, setErrorArabic] = useState<any>("");

    const formatTime = (utcString: Date | string | null | undefined) => {
        if (utcString) {
            const date = new Date(utcString);
            return date.toLocaleTimeString([], {
              hour: "numeric",
              minute: "2-digit",
              hour12: true
            })
        }
        return "";
  }

    function formatDate(dateString: Date | null | undefined): string {
        if (dateString) {
            return new Intl.DateTimeFormat("ar-EG", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
            }).format(dateString);
        }

        return "";
    }

    const createBooking = api.bookings.createBooking.useMutation();

    const handleBooking = async () => {
        if (!session || !date || !time) return;

        try {
            const result = await createBooking.mutateAsync({
                date: date,
                time: formatTime(time?.startTime),
                userId: session.user.id
            });
            console.log(result)
        } catch (error: any) {
            console.log(error.message)
            setError(error.message)
        }
    };

    useEffect(() => {
      if (error != "") {
        if (error === "Slot is already booked") {
          setErrorArabic("هذه الفترة الزمنية محجوزة. الرجاء العودة واختيار فترة زمنية أخرى.")
        } else if (error === "Slot not found for the selected date and time") {
          setErrorArabic("لم يتم العثور على الفترة الزمنية للوقت والتاريخ المحددين.")
        }
      }
    }, [error])

    return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={closeHandler}
        >
          <div
            className="rounded-lg bg-white p-6 shadow-lg lg:w-[400px]"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="mb-4 text-lg font-bold">
              <span
                dir="rtl"
                className={`${avenir_arabic.className} flex text-[18px] font-black`}
              >
                تأكيد معلومات الحجز              
            </span>
            </h2>
            <div className="flex flex-col items-end justify-end gap-3 mb-5 rounded-lg">
              <span
                dir="rtl"
                className={`${avenir_arabic.className} flex text-[14px] font-medium text-right mr-5 mt-5 flex items-center justify-center gap-3`}
              >
               <MdOutlinePersonOutline size={30} color={"blue"}/> {session?.user.name}              
              </span>
              <span
                dir="rtl"
                className={`${avenir_arabic.className} flex text-[14px] font-medium text-right mr-5 flex items-center justify-center gap-3`}
              >
               <MdOutlineAlternateEmail size={30} color={"blue"}/> {session?.user.email}              
              </span>
              <span
                dir="rtl"
                className={`${avenir_arabic.className} flex text-[14px] font-medium text-right mr-5 flex items-center justify-center gap-3`}
              >
                <MdOutlineCalendarToday size={30} color={"blue"}/> {formatTime(time?.startTime)} إلى {formatTime(time?.endTime)}, {formatDate(date)}              
              </span>
              
              <span
                dir="rtl"
                className={`${avenir_arabic.className} flex text-[14px] font-medium text-right mr-5 mb-5 flex items-center justify-center gap-3`}
              >
             <MdOutlineAccessTime size={30} color={"blue"}/> {time?.duration} دقيقة              
              </span>
            </div>

            {createBooking.isSuccess &&
                <div className="flex flex-col items-center justify-center mb-5 gap-1">
                  <MdOutlineCheckCircle className="text-green-700" size={70}/>
                    <span
                        dir="rtl"
                        className={`${avenir_arabic.className} text-center text-[14px] font-extrabold text-green-700`}
                    >
                        تم حجز الجلسة بنجاح! استخدم زر العودة للرجوع.             
                    </span>
                </div>
            }

            {createBooking.isError &&
                <div className="flex flex-col items-center justify-center mb-5 gap-1">
                  <BiXCircle className="text-red-700" size={70}/>
                    <span
                        dir="rtl"
                        className={`${avenir_arabic.className} text-center text-[14px] font-extrabold text-red-700`}
                    >
                     تعذر حجز الجلسة. {errorArabic}                    
                    </span>
                </div>
            }

            {createBooking.isPending &&
                <div className="flex flex-col items-center justify-center mb-5 gap-1">
                  <ImSpinner2 className="animation-spin" size={70}/>
                    <span
                        dir="rtl"
                        className={`${avenir_arabic.className} text-center text-[14px] text-black`}
                    >
                      جاري حجز الفترة الزمنية...
                    </span>
                </div>
            }
            <button
              className="
                flex w-full flex-row gap-5 rounded bg-blue-600 px-4 py-2 text-white cursor-pointer items-center justify-center 
                hover:bg-blue-700
                disabled:cursor-not-allowed disabled:bg-gray-400
              "
              onClick={handleBooking}
              disabled={createBooking.isPending || createBooking.isSuccess || createBooking.isError}
            >
              <span
                dir="rtl"
                className={`${avenir_arabic.className} flex text-[14px] font-medium`}
              >
                {createBooking.isPending ? "جارٍ الحجز..." : "تأكيد"}                 
            </span>
              
            </button>
            <button
              className="
              mt-2 flex w-full items-center justify-center rounded border px-4 py-2 cursor-pointer
              hover:bg-gray-100
              "
              onClick={closeHandler}
            >
              <span
                dir="rtl"
                className={`${avenir_arabic.className} flex text-[14px] font-medium`}
              >
                عودة
              </span>
            </button>
          </div>
        </div>
      );
}