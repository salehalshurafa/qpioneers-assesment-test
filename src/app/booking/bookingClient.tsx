"use client";

import Head from "next/head";
import Image from "next/image";
import Identity from "../../components/identity";
import About from "../../components/about";
import Calender from "~/components/calender";
import localFont from "next/font/local";
import { useState } from "react";
import dayjs from "dayjs";
// import { Ca } from "zod/v4/locales";
import { signOut } from "next-auth/react";
import type { Session } from "next-auth";
import LoginModal from "~/components/loginModal";
import AvailableTimes from "~/components/availableTimes";

const avenir_arabic = localFont({
  src: [
    {
      path: "../../../public/fonts/alfont_com_AlFont_com_AvenirArabic-Medium.otf",
      weight: "400",
      style: "normal",
    },
    // Add other weights/styles as needed
  ],
  variable: "--font-avenir-arabic",
});
export default function BookingPage({ session }: { session: Session | null }) {
  const [chosenDate, setChosenDate] = useState<dayjs.Dayjs | null>(null);
  const [askToLogin, setAskToLogin] = useState(false);

  const handleSession = () => {
    if (!session) {
      setAskToLogin(true);
    }
  };

  const closeModal = () => setAskToLogin(false);

  return (
    <>
      <Head>
        <title>Booking Page</title>
        <meta
          name="description"
          content="A booking page for QPioneers Test Application"
        />
      </Head>
      {askToLogin && <LoginModal closeHandler={closeModal} />}
      <main className="flex min-h-screen flex-col items-center px-8 py-10">
        <div className="flex h-[60px] w-full flex-row items-center justify-between">
          <div className="flex flex-row items-center gap-5">
            {session && (
              <button
                className="flex h-[35px] w-[86px] items-center justify-center rounded-[8px] bg-gray-300"
                onClick={() => signOut()}
              >
                <span
                  dir="rtl"
                  className={`${avenir_arabic.className} flex text-center text-[14px] font-medium`}
                >
                  تسجيل الخروج
                </span>
              </button>
            )}
            <Image src="/lamp.png" alt="Lamp" width={24} height={24} />
            <Image src="/chat.png" alt="Chat" width={24} height={24} />
            <Image src="/bell.png" alt="Bell" width={24} height={24} />
          </div>
          <span
            dir="rtl"
            className={`h-[35px] w-[86px] ${avenir_arabic.className} flex items-center justify-end text-[22px] font-black`}
          >
            المستشار
          </span>
        </div>
        <div className="flex flex-row gap-20">
          <div className="flex flex-col gap-10">
            <div className="h-[462px] w-[380px] rounded-[12px] bg-[#F7F7F7]">
              <span
                dir="rtl"
                className={`width-86 height-35 ${avenir_arabic.className} flex px-5 pt-5 text-[18px] font-black`}
              >
                الأيام المتاحة
              </span>
              <span
                dir="rtl"
                className={`width-86 height-35 ${avenir_arabic.className} flex px-5 text-[14px] font-medium`}
              >
                مدة الجلسة 60 دقيقة محددة سابقاً من قبل المستشار
              </span>
              <div className="flex h-[324px] w-[380px] items-center justify-center">
                <Calender onDateSelect={(date) => setChosenDate(date)} />
              </div>
            </div>
            <div className="flex h-[324px] w-[380px] flex-col rounded-[12px] bg-[#F7F7F7]">
              <span
                dir="rtl"
                className={`${avenir_arabic.className} mx-5 mt-5 text-right text-[18px] font-extrabold`}
              >
                الأوقات المتاحة
              </span>
              <span
                dir="rtl"
                className={`${avenir_arabic.className} mx-5 text-right text-[14px] font-medium`}
              >
                سيتم الحجز بتوقيت بلدك الحالي{" "}
              </span>
              <AvailableTimes date={chosenDate?.format("YYYY-MM-DD") ?? ""} />
              <button
                className={`m-5 flex h-[38px] w-[332px] items-center justify-center rounded-[8px] bg-[#0A66D2] py-3 hover:cursor-pointer hover:bg-[#004182]`}
                onClick={handleSession}
              >
                <span
                  dir="rtl"
                  className={`${avenir_arabic.className} flex text-[14px] font-extrabold text-white`}
                >
                  حجز جلسة
                </span>
              </button>
            </div>
          </div>
          <div className="flex h-[578px] w-[600px] flex-col items-end gap-5 rounded-[12px] bg-[#F7F7F7]">
            <Identity />
            <About />
          </div>
        </div>
      </main>
    </>
  );
}
