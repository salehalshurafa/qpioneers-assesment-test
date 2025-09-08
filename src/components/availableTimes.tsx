/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-floating-promises */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
"use client";

import { api } from "~/trpc/react";
import localFont from "next/font/local";
import { useState, useEffect } from "react";
import { ImSpinner2 } from "react-icons/im"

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

export type SlotObject = {
  id: string, 
  date: string | Date, 
  startTime: string | Date,
  endTime: string | Date,
  duration: number,
  isBooked: boolean | string
}

export default function AvailableTimes(
  { 
    date, 
    onSlotSelect, 
    onRefetch 
  }: { 
    date:Date|null, 
    onSlotSelect: (slot: SlotObject | null) => void, 
    onRefetch?: (refetch: () => Promise<void>) => void 
  }) {

  const [results, setResults] = useState<any[]>([]);
  const [checked, setChecked] = useState(false); // track whether we fetched once
  const [selectedSlot, setSelectedSlot] = useState<string | Date | null>(null);

  //const actuaDate = new Date(date ? date : new Date().toISOString());
  const { refetch, isFetching } = api.slots.getSlots.useQuery(
    { date: date! },
    { enabled: false },
  );

  useEffect(() => {
    if (onRefetch) {
      onRefetch(async () => {
        const result = await refetch();
        const slots = result.data ?? [];
        setResults(slots);
        setChecked(true);
        onSlotSelect(null);
      });
    }
  }, [])

  useEffect(() => {
    const fetchSlots = async () => {
      if (!date) return;
      const result = await refetch();
      const slots = result.data ?? [];
      setResults(slots);
      setChecked(true);
      onSlotSelect(null);
    }

    fetchSlots();
  }, [date, refetch])

  const formatTime = (utcString: string) => {
    const date = new Date(utcString);
    return date.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    })
  }

  const handleSlotSelect = (slot: SlotObject) => {
    setSelectedSlot(slot.startTime);
    if(onSlotSelect) onSlotSelect(slot);
  }

  return (
    <div>
      {date ? (
        <div className="m-5">
          {isFetching ? (
            <div className="flex items-center justify-center flex-col gap-2"> 
              <ImSpinner2 size={40} className="animate-spin"/>
              <span className={` ${avenir_arabic.className} text-black text-[14px]`}>جارى تحميل الفترات الزمنية المتاحة...</span>
            </div>
          ) : checked ? (
            results.length === 0 ? (
              <div className="flex items-center justify-center"> 
                <span
                  dir="rtl"
                  className={`${avenir_arabic.className} text-gray-500 text-[14px]`}
                >
                  لم يتم العثور على فترات زمنية متاحة في اليوم المحدد.
                </span>
              </div>   
            ) : (
              <div className="grid grid-cols-3 sm:max-md:grid-cols-5 sm:max-lg:gap-x-7 gap-3 w-full" >
                {results.map((slot, i) => (
                  <button
                    key={i}
                    onClick={() => handleSlotSelect(slot)}
                    className={`${avenir_arabic.className} xs:w-[105px] xs:h-[40px] p-3 rounded-[8px] border-[#969696] border-[1px] shadow-[2px] text-center font-extrabold xs:text-[14px] items-center justify-center flex
                    text-[12px] w-[85px] h-[40px]
                      ${selectedSlot === slot.startTime ? "bg-blue-600 text-white" : "bg-white hover:bg-gray-100"}
                    `}
                    dir="ltr"
                  >
                    {formatTime(slot.startTime)}
                  </button>
                ))}
              </div>
            )
          ) : null}
        </div>
      ) : (
        <div className="flex mt-5 p-5 items-center justify-center">
          <span
            dir="rtl"
            className={`${avenir_arabic.className} font-medium text-[14px] text-gray-400`}
          >
            الرجاء تحديد تاريخ لرؤية الفترات الزمنية المتاحة
          </span>
        </div>
      )}
    </div>
  );
}
