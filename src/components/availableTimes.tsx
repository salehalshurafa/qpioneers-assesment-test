import { api } from "~/trpc/react"; // adjust the import path to match your project
import postgres from "postgres";

export default function AvailableTimes({ date }: { date: string }) {
  const dbTest = api.dbss.testConnection.useQuery(undefined, {
    enabled: false,
  });

  const testDbConnection = async () => {
    const result = await dbTest.refetch();
    console.log(result.data);
  };
  // const actuaDate = new Date(date ? date : new Date().toISOString());
  // //actuaDate.setHours(0, 0, 0, 0);
  // const { data: timeSlots, refetch } = api.slots.getSlots.useQuery(
  //   { date: actuaDate.toISOString() },
  //   { enabled: false }, // don't fetch automatically
  // );

  // const handleClick = async () => {
  //   const result = await refetch(); // triggers the query manually
  //   console.log(result.data); // logs the slots
  // };

  // return (
  //   <div>
  //     {date ? (
  //       <div>
  //         <button
  //           className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
  //           onClick={handleClick}
  //         >
  //           Get Slots
  //         </button>
  //       </div>
  //     ) : (
  //       <div className="flex flex-wrap gap-2 p-5">Select a date!</div>
  //     )}
  //   </div>
  // );
  return <div onClick={testDbConnection}>Available Times Component</div>;
}
