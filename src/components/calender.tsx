"use client";

import React, { useState } from "react";
import localFont from "next/font/local";
import { FaChevronRight, FaChevronLeft } from "react-icons/fa6";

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


export default function Calendar({ onDateSelect }: {onDateSelect: (date: Date) => void}) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const today = new Date();

  const startOfMonth = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth(), 1);

  const endOfMonth = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0);

  const getWeekdays = () => {
    const formatter = new Intl.DateTimeFormat("ar", { weekday: "short" });
    const days: string[] = [];
    for (let i = 0; i < 7; i++) {
      const temp = new Date(2025, 8, 7 + i);
      days.push(formatter.format(temp));
    }
    return days;
  };

  const goPrevMonth = () =>
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  const goNextMonth = () =>
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    if (onDateSelect) onDateSelect(date);
  };

  const startMonth = startOfMonth(currentDate);
  const endMonth = endOfMonth(currentDate);

  const startWeekday = startMonth.getDay();

  const prevMonthDays: Date[] = [];
  for (let i = startWeekday - 1; i >= 0; i--) {
    const d = new Date(startMonth.getFullYear(), startMonth.getMonth(), -i);
    prevMonthDays.push(d);
  }

  const currentMonthDays: Date[] = [];
  for (let i = 1; i <= endMonth.getDate(); i++) {
    currentMonthDays.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), i));
  }

  const totalDaysSoFar = prevMonthDays.length + currentMonthDays.length;
  const nextMonthDays: Date[] = [];
  for (let i = 1; i <= 42 - totalDaysSoFar; i++) {
    nextMonthDays.push(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, i));
  }

  const daysArray = [...prevMonthDays, ...currentMonthDays, ...nextMonthDays];

  const weekdays = getWeekdays();

  const isSameDay = (d1: Date, d2: Date) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  const isBeforeDay = (d1: Date, d2: Date) =>
    d1.getFullYear() < d2.getFullYear() ||
    (d1.getFullYear() === d2.getFullYear() &&
      (d1.getMonth() < d2.getMonth() ||
        (d1.getMonth() === d2.getMonth() && d1.getDate() < d2.getDate())));

  const monthFormatter = new Intl.DateTimeFormat("ar", { month: "long", year: "numeric" });
  const monthLabel = monthFormatter.format(currentDate);

  return (
    <div className="lg:h-[304px] lg:w-[330px] lg:p-4 xs:px-7 max-lg:pt-4 max-lg:py-4">
      <div className="mb-2 flex items-center justify-between">
        <button className={`${avenir_arabic.className} text-gray-500`} onClick={goPrevMonth}>
          <FaChevronLeft />
        </button>
        <div className={`${avenir_arabic.className} font-black`}>{monthLabel}</div>
        <button className={`${avenir_arabic.className} text-gray-500`} onClick={goNextMonth}>
          <FaChevronRight />
        </button>
      </div>

      <div
        className={`${avenir_arabic.className} grid grid-cols-7 justify-items-center lg:gap-12 gap-5 px-2 text-[14px] font-medium`}
      >
        {weekdays.map((day, idx) => (
          <div key={idx} className="flex h-[40px] w-[47px] items-center justify-center">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 justify-items-center gap-x-12  px-2 text-[14px]">
        {daysArray.map((day, idx) => {
          const isCurrentMonth = day.getMonth() === currentDate.getMonth();
          const isPreviousMonth = day < startMonth;
          const isNextMonth = day > endMonth;
          const isPast = isCurrentMonth && isBeforeDay(day, today);

          return (
            <div
              key={idx}
              data-testid={`day-${day.toISOString().split("T")[0]}`} // added this for the playwright test, do not remove it
              className={`rounded-[8px] ${avenir_arabic.className} font-extrabold ${
                isCurrentMonth && selectedDate && isSameDay(day, selectedDate)
                  ? "bg-blue-500 text-white"
                  : isPreviousMonth
                  ? "cursor-default text-gray-200"
                  : isNextMonth
                  ? "cursor-default text-gray-300"
                  : isPast
                  ? "cursor-default text-gray-300"
                  : "cursor-pointer hover:bg-blue-100"
              } flex h-[40px] w-[47px] items-center justify-center cursor-pointer`}
              onClick={() =>
                !isPreviousMonth && !isNextMonth && !isPast && handleSelectDate(day)
              }
            >
              {day.getDate()}
            </div>
          );
        })}
      </div>
    </div>
  );
}
