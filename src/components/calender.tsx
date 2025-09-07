"use client";

import React, { useState } from "react";
import dayjs from "dayjs";
import "dayjs/locale/ar";
import localeDate from "dayjs/plugin/localeData";
import localFont from "next/font/local";
import { FaChevronRight } from "react-icons/fa6";
import { FaChevronLeft } from "react-icons/fa6";

const avenir_arabic = localFont({
  src: [
    {
      path: "../../public/fonts/alfont_com_AlFont_com_AvenirArabic-Medium.otf",
      weight: "400",
      style: "normal",
    },
    // Add other weights/styles as needed
  ],
  variable: "--font-avenir-arabic",
});

dayjs.extend(localeDate);
dayjs.locale("ar");

interface CalenderProps {
  onDateSelect?: (date: dayjs.Dayjs) => void;
}

export default function Calender({ onDateSelect }: CalenderProps) {
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs | null>(null);

  const today = dayjs();

  const startOfMonth = currentDate.startOf("month");
  const endOfMonth = currentDate.endOf("month");

  const weekdays = dayjs.weekdays();

  const startWeekday = startOfMonth.day();

  const prevMonthDays = Array.from({ length: startWeekday }, (_, i) =>
    startOfMonth.subtract(startWeekday - i, "day"),
  );

  const currentMonthDays = Array.from({ length: endOfMonth.date() }, (_, i) =>
    startOfMonth.date(i + 1),
  );

  // Days from next month to fill end and ensure 6 rows
  const totalDaysSoFar = prevMonthDays.length + currentMonthDays.length;
  const totalDays = 42; // 6 rows * 7 columns
  const nextMonthDaysCount = totalDays - totalDaysSoFar;
  const nextMonthDays = Array.from({ length: nextMonthDaysCount }, (_, i) =>
    endOfMonth.add(i + 1, "day"),
  );

  const daysArray = [...prevMonthDays, ...currentMonthDays, ...nextMonthDays];

  const goPrevMonth = () => setCurrentDate(currentDate.subtract(1, "month"));
  const goNextMonth = () => setCurrentDate(currentDate.add(1, "month"));

  const handleSelectDate = (day: dayjs.Dayjs) => {
    setSelectedDate(day);
    if (onDateSelect) onDateSelect(day);
  };

  return (
    <div className="h-[304px] w-[330px] p-4">
      <div className="mb-2 flex items-center justify-between">
        <button
          className={`${avenir_arabic.className} text-gray-500`}
          onClick={goPrevMonth}
        >
          <FaChevronLeft />
        </button>
        <div className={`${avenir_arabic.className} font-black`}>
          {currentDate.format("MMMM YYYY")}
        </div>
        <button
          className={`${avenir_arabic.className} text-gray-500`}
          onClick={goNextMonth}
        >
          <FaChevronRight />
        </button>
      </div>
      <div
        className={`${avenir_arabic.className} grid grid-cols-7 justify-items-center gap-12 px-2 text-[14px] font-medium`}
      >
        {weekdays.map((day, idx) => (
          <div
            key={idx}
            className="flex h-[40px] w-[47px] items-center justify-center"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 justify-items-center gap-x-12 px-2 text-[14px]">
        {daysArray.map((day, idx) => {
          const isCurrentMonth = day.month() === currentDate.month();
          const isPreviousMonth = day.isBefore(startOfMonth, "month");
          const isNextMonth = day.isAfter(endOfMonth, "month");
          const isPast = isCurrentMonth && day.isBefore(today, "day"); // dim past days
          return (
            <div
              key={idx}
              className={`cursor-pointer rounded-[8px] ${avenir_arabic.className} font-extrabold ${
                isCurrentMonth && selectedDate?.isSame(day, "day")
                  ? "bg-blue-500 text-white"
                  : isPreviousMonth
                    ? "cursor-default text-gray-200"
                    : isNextMonth
                      ? "cursor-default text-gray-300"
                      : isPast
                        ? "cursor-default text-gray-300"
                        : "cursor-pointer hover:bg-blue-100"
              } flex h-[40px] w-[47px] items-center justify-center`}
              onClick={() =>
                !isPreviousMonth &&
                !isNextMonth &&
                !isPast &&
                handleSelectDate(day)
              }
            >
              {day.format("D")}
            </div>
          );
        })}
      </div>
    </div>
  );
}
