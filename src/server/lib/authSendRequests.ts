/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { createTransport } from "nodemailer";

export async function sendVerificationRequest({ identifier, url, provider }: {identifier: any, url: any, provider: any}) {
      const { host } = new URL(url);
      const transport = createTransport(provider.server);

      const result = await transport.sendMail({
        to: identifier,
        from: provider.from,
        subject: `تسجيل الدخول إلى QPioneers Booking System`,
        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px; text-align: center; background: #f9f9f9; border-radius: 8px;">
            <h2 style="color: #0A66D2;" dir="rtl">مرحبا بكم في QPioneers Booking System</h2>
            <p dir="trtl">انقر أدناه لتسجيل الدخول:</p>
            <a href="${url}" 
              style="display:inline-block; padding:10px 20px; background:#0A66D2; color:white; border-radius:6px; text-decoration:none;"
              dir="rtl">
              تسجيل الدخول
            </a>
            <p style="margin-top:20px; font-size:12px; color:#666; " dir="rtl">إذا لم تطلب تسجيل الدخول، يمكنك تجاهل هذه الرسالة.</p>
          </div>
        `,
        text: `Sign in to ${host}\n${url}\n\n`, // plain text fallback
      });
}
