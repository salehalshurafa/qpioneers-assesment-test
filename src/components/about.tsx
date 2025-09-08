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

export default function About() {
  return (
    <div className="flex flex-col w-full items-end gap-8 px-5 pb-5 text-[14px]" dir="ltr">
      <div className="flex flex-col gap-2">
        <div className="flex flex-col">
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right font-extrabold`}
          >
            نبذة تعريفية
          </span>
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right font-medium`}
          >
            متخصّص في تطوير وادارة المنتجات الرقمية. مهتم في البزنس ولي عدة
            تجارب فيه. مستثمر. معد ومقدم بودكاست #سوالف_بزنس
          </span>
        </div>
        <div className="flex flex-col">
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right font-extrabold`}
          >
            نبذة
          </span>
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right font-medium`}
          >
            أشياء يمكنني أن أنصح بها:
          </span>
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right font-medium`}
          >
            - اشتراك e-com
          </span>
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right font-medium`}
          >
            - اعتماد الوسائط الرقمية / المنصة
          </span>
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right font-medium`}
          >
            - بناء + تحجيم SaaS
          </span>
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right font-medium`}
          >
            - الاستثمار المبكر
          </span>
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right font-medium`}
          >
            - استراتيجيات نمو تويتر
          </span>
          <span
            dir="rtl"
            className={`${avenir_arabic.className} text-right font-medium`}
          >
            - بناء المجتمع
          </span>
        </div>
      </div>

      <span
        dir="rtl"
        className={`${avenir_arabic.className} text-right font-medium`}
      >
        أحب مساعدة الآخرين ، وخاصة رواد الأعمال الجائعين.
      </span>
      <span
        dir="rtl"
        className={`${avenir_arabic.className} text-right font-medium`}
      >
        توسيع نطاق مجتمع المؤسس الخاص حاليًا.{" "}
      </span>
    </div>
  );
}
