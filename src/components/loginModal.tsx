"use client";

import localFont from "next/font/local";
import { signIn } from "next-auth/react";
import Image from "next/image";
import { useState } from "react";
import { MdOutlineCheckCircle } from "react-icons/md";
import { BiXCircle } from "react-icons/bi";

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


export default function LoginModal({ closeHandler }: {closeHandler: () => void}) {

  const [userEmail, setUserEmail] = useState<string>("");
  const [msg, setMsg] = useState<string>("");
  const [emailSuccess, setEmailSuccess] = useState<string>("");

  const handleLogIn = async () => {
    const result = await signIn("nodemailer", {email: userEmail, redirect: false});

    if (result?.error) {
      setMsg("لم نتمكن من الوصول إلى بريدك الإلكتروني. يُرجى التأكد من صحة عنوان البريد الإلكتروني الذي أدخلته أو المحاولة مرة أخرى لاحقًا.")
      setEmailSuccess("e")
    } else {
      setMsg("لقد تم إرسال بريد إلكتروني إلى بريدك الإلكتروني لتسجيل الدخول. يرجى التحقق من بريدك الإلكتروني.")
      setEmailSuccess("s");
    }
  }
  
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={closeHandler}
    >
      <div
        className="w-[320px] rounded-lg bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="mb-4 text-lg font-bold">
          <span
            dir="rtl"
            className={`${avenir_arabic.className} flex text-[18px] font-black`}
          >
            الرجاء تسجيل الدخول
          </span>
        </h2>
        <p className="mb-4">
          <span
            dir="rtl"
            className={`${avenir_arabic.className} flex text-[14px] font-medium`}
          >
            يجب عليك تسجيل الدخول لحجز جلسة
          </span>
        </p>
        <div className="flex flex-col items-center justify-center">
          <button
            className="flex items-center justify-center w-full flex-row gap-5 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            onClick={() => signIn("google")}
          >
            <span
              dir="rtl"
              className={`${avenir_arabic.className} flex text-[14px] font-medium`}
            >
              تسجيل الدخول باستخدام Google
            </span>
            <Image src="/google.png" alt="Google Logo" width={20} height={20} />
          </button>
          <div className='my-4 flex w-full items-center justify-evenly before:mr-4 before:block before:h-px before:flex-grow before:bg-stone-400 after:ml-4 after:block after:h-px after:flex-grow after:bg-stone-400'>
            أو
          </div>
          {emailSuccess === "s" && 
          <div className="flex flex-col items-center justify-center mb-5 gap-1">
            <MdOutlineCheckCircle className="text-green-700" size={70}/>
              <span
                  dir="rtl"
                  className={`${avenir_arabic.className} text-center text-[14px] font-extrabold text-green-700`}
              >
                {msg}            
              </span>
          </div>
          }
          {emailSuccess === "e" && 
            <div className="flex flex-col items-center justify-center mb-5 gap-1">
              <BiXCircle className="text-red-700" size={70}/>
                <span
                    dir="rtl"
                    className={`${avenir_arabic.className} text-center text-[14px] font-extrabold text-red-700`}
                >
                  {msg}                    
                </span>
            </div>
          }
          <input 
            className=
            {`${avenir_arabic.className} border-black border-1 rounded w-full px-4 py-2 placeholder-gray-500`} 
            placeholder="أدخل بريدك الإلكتروني"
            dir="rtl"
            value={userEmail}
            onChange={(e) => setUserEmail(e.target.value ?? "")}
           />      
          <button
            className="flex items-center justify-center w-full flex-row rounded bg-black px-4 py-2 text-white hover:bg-black/80 mt-2"
            onClick={handleLogIn}
          >
            <span
              dir="rtl"
              className={`${avenir_arabic.className} flex text-[14px] font-medium`}
            >
              تسجيل الدخول باستخدام Email
            </span>
          </button>
          <button
            className="mt-2 flex w-full items-center justify-center rounded border px-4 py-2 hover:bg-gray-100"
            onClick={closeHandler}
          >
            <span
              dir="rtl"
              className={`${avenir_arabic.className} flex text-[14px] font-medium`}
            >
              إلغاء
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
