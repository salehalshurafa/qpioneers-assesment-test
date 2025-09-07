// import { api } from "~/trpc/react"; // adjust the import path to match your project

// export default function PopulateSlotsButton() {
//   const populateSlots = api.slots.populateSeptemberSlots.useMutation();

//   const handleClick = async () => {
//     try {
//       const res = await populateSlots.mutateAsync();
//       alert(res.message);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to populate slots");
//     }
//   };

//   return (
//     <button
//       className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
//       onClick={handleClick}
//     >
//       Populate September Slots
//     </button>
//   );
// }
