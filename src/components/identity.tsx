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
    <div className="
      flex flex-col sm:flex-row w-full gap-5 border-b-1 border-b-gray-200 p-5 max-md:justify-center max-md:items-center
    " dir="rtl">
      {/* {<div className="xl:h-[180px] xl:w-[180px]">
        <Image src="/lady.png" alt="lady" width={150} height={150}/>
      </div>} */}
      <Image src="/lady.png" alt="lady" width={155} height={150}/>
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2 max-sm:items-center">
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-center sm:text-right text-[18px] font-black`}
          >
            سـارة أحمد{" "}
          </span>
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-center sm:text-right text-[14px] font-medium sm:pl-20`}
          >
            مؤسس ، مستثمر ، شريك في اكبر شركات التقنية بالمملكة ، خبرة 35 عاماً
          </span>
          <div className="sm:items-end">
            <Image src="/socials.png" alt="Socials" width={88} height={24} />
          </div>
        </div>
        <span
          dir="rtl"
          className={`${avenir_arabic.className} text-center sm:text-right text-[14px] font-extrabold`}
        >
          متاح للجلسات
        </span>
      </div>
    </div>
    
  );
}