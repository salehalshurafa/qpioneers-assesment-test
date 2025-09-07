import localFont from "next/font/local";
import { signIn } from "next-auth/react";
import Image from "next/image";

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

interface LoginModalProps {
  closeHandler: () => void;
}

export default function LoginModal({ closeHandler }: LoginModalProps) {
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
        <button
          className="flex w-full flex-row gap-5 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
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
  );
}
