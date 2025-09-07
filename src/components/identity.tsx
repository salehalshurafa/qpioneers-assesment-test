import Image from "next/image";
import localFont from "next/font/local";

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

export default function Identity() {
  return (
    <div className="flex h-[190px] w-[600px] flex-row gap-5 border-b-1 border-b-gray-200 px-5 py-5">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right text-[18px] font-black`}
          >
            سـارة أحمد{" "}
          </span>
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right text-[14px] font-medium`}
          >
            مؤسس ، مستثمر ، شريك في اكبر شركات التقنية بالمملكة ، خبرة 35 عاماً
          </span>
          <div className="place-items-end">
            <Image src="/socials.png" alt="Socials" width={88} height={24} />
          </div>
        </div>
        <span
          dir="rtl"
          className={`${avenir_arabic.className} text-right text-[14px] font-extrabold`}
        >
          متاح للجلسات
        </span>
      </div>
      <div className="h-[150px] w-[150px]">
        <Image src="/lady.png" alt="Lady" width={150} height={150} />
      </div>
    </div>
  );
}
