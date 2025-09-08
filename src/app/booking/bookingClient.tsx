"use client";

import Head from "next/head";
import Image from "next/image";
import Identity from "../../components/identity";
import About from "../../components/about";
import Calender from "~/components/calender";
import localFont from "next/font/local";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
// import { Ca } from "zod/v4/locales";
import { signOut } from "next-auth/react";
import type { Session } from "next-auth";
import LoginModal from "~/components/loginModal";
import AvailableTimes from "~/components/availableTimes";
import BookingConfirmationModal from "~/components/bookingConfirmationModal";
import { type SlotObject } from "~/components/availableTimes";
import { TbLogout2, TbLogin2 } from "react-icons/tb";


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
  const [chosenDate, setChosenDate] = useState<Date | null>(null);
  const [chosenTime, setChosenTime] = useState<SlotObject | null>(null);
  const [askToLogin, setAskToLogin] = useState(false);
  const [bookingConfirmation, setBookingConfirmation] = useState(false);
   const [refetchSlots, setRefetchSlots] = useState<(() => Promise<void>) | null>(null);

  const closeLoginModal = () => setAskToLogin(false);

  const closeBookingConfirmationModal = async () => {
    setBookingConfirmation(false);
   
    if (refetchSlots) {
      await refetchSlots();
    }
  };

  const handleBookingButton = () => {
    if (!session) setAskToLogin(true);
    else if (chosenTime && chosenDate) setBookingConfirmation(true);
  }

  return (
    <>
      <Head>
        <title>Booking Page</title>
        <meta
          name="description"
          content="A booking page for QPioneers Test Application"
        />
      </Head>
      {askToLogin && <LoginModal closeHandler={closeLoginModal} />}
      {bookingConfirmation && <BookingConfirmationModal date={chosenDate} time={chosenTime} session={session} closeHandler={closeBookingConfirmationModal}/>}
      <main className="flex min-h-screen flex-col items-center max-lg:justify-center px-8 py-10 overflow-scroll ">
        <div className="flex h-[60px] w-full flex-row items-center justify-between">
          <div className="flex flex-row items-center lg:gap-5 gap-2">
            {session && (
              <button
                onClick={() => signOut()}
                className="cursor-pointer"
              >
                <TbLogout2 size={24} className="hover:text-red-500"/>
              </button>
            )}

            {!session && (
              <button
                onClick={() => setAskToLogin(true)}
                className="cursor-pointer"
              >
                <TbLogin2 size={24} className="hover:text-blue-500"/>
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
        <div className="flex flex-col lg:flex-row gap-10" dir="rtl">
          <div className="flex flex-col h-auto lg:h-[578px] xl:w-[600px] rounded-[12px] bg-[#F7F7F7] gap-2">
              <Identity/>
              <About/>
          </div>
          <div className="flex flex-col md:max-lg:flex-row gap-10 items-center justify-center">
            <div className="h-auto lg:h-[430px] w-auto lg:w-[380px] rounded-[12px] bg-[#F7F7F7]">
              <span
                dir="rtl"
                className={`${avenir_arabic.className} flex px-5 pt-5 text-[18px] font-black`}
              >
                الأيام المتاحة
              </span>
              <span
                dir="rtl"
                className={`${avenir_arabic.className} flex px-5 text-[14px] font-medium`}
              >
                مدة الجلسة 60 دقيقة محددة سابقاً من قبل المستشار
              </span>
              <div className="flex md:w-[350px] lg:w-[380px] lg:h-[324px] items-center justify-center" dir="ltr">
                <Calender onDateSelect={(date) => setChosenDate(date)} />
              </div>
            </div>
            <div className="flex h-auto md:w-[350px] lg:w-[380px] md:max-lg:h-[412px] lg:h-[335px] flex-col rounded-[12px] bg-[#F7F7F7]">
              <span
                dir="rtl"
                className={`${avenir_arabic.className} px-5 pt-5 text-right text-[18px] font-extrabold`}
              >
                الأوقات المتاحة
              </span>
              <span
                dir="rtl"
                className={`${avenir_arabic.className} px-5 text-right text-[14px] font-medium`}
              >
                سيتم الحجز بتوقيت بلدك الحالي.
              </span>
               <AvailableTimes date={chosenDate} onSlotSelect={(time) => setChosenTime(time)} onRefetch={(refetch) => setRefetchSlots(() => refetch)}/>
              <button
                className={`m-5 flex h-[38px] lg:w-[332px] items-center justify-center rounded-[8px] bg-[#0A66D2] py-3 hover:cursor-pointer hover:bg-[#004182]`}
                onClick={handleBookingButton}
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
        </div>
      </main>
    </>
  );
}
