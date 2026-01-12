import React from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from "react-redux";
import { DecrementQty, IncrementQty, RemoveItem } from "../redux/cartSlice";
import { toast } from "react-toastify"; // Import toast

function Card2({ name, id, price, image, qty }) {
  let dispatch = useDispatch();

  // Function to handle the remove item action
  const handleRemoveItem = () => {
    dispatch(RemoveItem(id)); // Remove the item from the cart
    toast.error(`${name} removed from your dish!`, {
      // Toast notification with red color
      position: "top-right",
      autoClose: 1000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "colored", // This will use the default red theme for error messages
    });
  };

  return (
    <div className="w-full h-[120px] p-2 shadow-lg flex justify-between">
      <div className="w-[60%] h-full flex gap-5">
        <div className="w-[60%] h-full overflow-hidden rounded-lg">
          <img src={image} alt="" className="object-cover" />
        </div>
        <div className="w-[40%] h-full flex flex-col gap-3">
          <div className="text-lg text-gray-700 font-semibold">{name}</div>
          <div className="w-[110px] h-[50px] bg-slate-400 flex rounded-lg overflow-hidden shadow-lg font-semibold border-2 border-green-400 text-xl">
            <button
              className="w-[30%] h-full bg-white flex justify-center items-center text-emerald-500 hover:bg-slate-200"
              onClick={() => {
                qty > 1 ? dispatch(DecrementQty(id)) : 1;
              }}
            >
              -
            </button>
            <span className="w-[40%] h-full bg-slate-200 flex justify-center items-center text-emerald-500">
              {qty}
            </span>
            <button
              className="w-[30%] h-full bg-white flex justify-center items-center text-emerald-500 hover:bg-slate-200"
              onClick={() => {
                dispatch(IncrementQty(id));
              }}
            >
              +
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col justify-start items-end gap-7">
        <span className="text-xl text-green-500 font-semibold">
          Rs {price} /-
        </span>
        <RiDeleteBin6Line
          className="w-[30px] h-[30px] text-red-600 cursor-pointer"
          onClick={handleRemoveItem} // Call handleRemoveItem function when clicked
        />
      </div>
    </div>
  );
}

export default Card2;

// import React from "react";
// import image1 from "../assets/image1.avif";
// import { RiDeleteBin6Line } from "react-icons/ri";
// import { useDispatch } from "react-redux";
// import { DecrementQty, IncrementQty, RemoveItem } from "../redux/cartSlice";
// function Card2({ name, id, price, image, qty }) {
//   let dispatch = useDispatch();
//   return (
//     <div className="w-full h-[120px]  p-2 shadow-lg flex justify-between">
//       <div className="w-[60%] h-full flex gap-5">
//         <div className="w-[60%] h-full overflow-hidden rounded-lg">
//           <img src={image} alt="" className="object-cover" />
//         </div>
//         <div className="w-[40%] h-full flex flex-col gap-3">
//           <div className="text-lg text-gray-700 font-semibold">{name}</div>
//           <div className="w-[110px] h-[50px] bg-slate-400 flex rounded-lg overflow-hidden shadow-lg font-semibold border-2 border-green-400 text-xl">
//             <button
//               className="w-[30%] h-full bg-white flex justify-center items-center text-emerald-500 hover:bg-slate-200"
//               onClick={() => {
//                 qty>1 ? dispatch(DecrementQty(id)) : 1
//               }}
//             >
//               -
//             </button>
//             <span className="w-[40%] h-full bg-slate-200 flex justify-center items-center text-emerald-500">
//               {qty}
//             </span>
//             <button
//               className="w-[30%] h-full bg-white flex justify-center items-center text-emerald-500 hover:bg-slate-200"
//               onClick={() => {
//                 dispatch(IncrementQty(id));
//               }}
//             >
//               +
//             </button>
//           </div>
//         </div>
//       </div>
//       <div className="flex flex-col justify-start items-end gap-7">
//         <span className="text-xl text-green-500 font-semibold">
//           Rs {price} /-
//         </span>
//         <RiDeleteBin6Line
//           className="w-[30px] h-[30px] text-red-600 cursor-pointer"
//           onClick={() => dispatch(RemoveItem(id))}
//         />
//       </div>
//     </div>
//   );
// }

// export default Card2;
