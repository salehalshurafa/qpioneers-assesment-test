import { redirect } from "next/navigation";
import { auth } from "~/server/auth";
import BookingClient from "./booking/bookingClient";

export default async function BookingPage() {
  const session = await auth();

  // if (!session?.user) {
  //   redirect("/");
  // }

  return <BookingClient session={session} />;
}
