import React from "react";
import { GiChickenOven } from "react-icons/gi";
import { LuLeafyGreen } from "react-icons/lu";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { AddItem } from "../redux/cartSlice";

function Card({ name, image, id, price, type }) {
  const dispatch = useDispatch();

  return (
    <div className="w-[300px] h-[450px] bg-white p-4 rounded-lg shadow-lg flex flex-col gap-3 hover:border-2 border-green-400">
      {/* Image */}
      <div className="w-[100%] h-[60%] overflow-hidden rounded-lg">
        <img src={image} alt="Food" className="object-cover w-full h-full" />
      </div>

      {/* Info Section */}
      <div className="flex flex-col justify-between h-[25%] p-2">
        <div className="text-2xl font-semibold text-gray-800">{name}</div>

        <div className="flex justify-between items-center mt-2 text-sm">
          <div className="text-emerald-500 font-bold">Rs {price}/-</div>
          <div className="flex items-center text-gray-600">
            {type === "veg" ? (
              <LuLeafyGreen className="mr-1 text-emerald-500" />
            ) : (
              <GiChickenOven className="mr-1 text-emerald-500" />
            )}
            <span className="text-emerald-500 font-semibold">{type}</span>
          </div>
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        className="w-full bg-emerald-600 p-2 rounded-xl hover:bg-emerald-500 transition-all mt-auto text-white"
        onClick={() => {
          dispatch(AddItem({ id, name, price, image, qty: 1 }));
          toast.success("Item added to cart");
        }}
      >
        Add to dish
      </button>
    </div>
  );
}

export default Card;

// import React from "react";
// import { GiChickenOven } from "react-icons/gi";
// import { LuLeafyGreen } from "react-icons/lu";
// import { useDispatch } from "react-redux";
// import { toast } from "react-toastify";
// import { AddItem } from "../redux/cartSlice"; // Import the AddItem action

// function Card({ name, image, id, price, type }) {
//   let dispatch = useDispatch();

//   return (
//     <div className="w-[300px] h-[450px] bg-white p-4 rounded-lg shadow-lg flex flex-col gap-3 hover:border-2 border-green-400">
//       {/* Image */}
//       <div className="w-[100%] h-[60%] overflow-hidden rounded-lg">
//         <img src={image} alt="Food" className="object-cover w-full h-full" />
//       </div>

//       {/* Content section */}
//       <div className="flex flex-col justify-between h-[25%] p-2">
//         {/* Food Name */}
//         <div className="text-2xl font-semibold text-gray-800">{name}</div>

//         {/* Price and Type */}
//         <div className="flex justify-between items-center mt-2 text-sm">
//           <div className="text-emerald-500 font-bold">Rs {price}/-</div>
//           <div className="flex items-center text-gray-600">
//             {type === "veg" ? (
//               <LuLeafyGreen className="mr-1 text-emerald-500" />
//             ) : (
//               <GiChickenOven className="mr-1 text-emerald-500" />
//             )}
//             <span className="text-emerald-500 font-semibold">{type}</span>
//           </div>
//         </div>
//       </div>

//       {/* Button */}
//       <button
//         className="w-full bg-emerald-600 p-2 rounded-xl hover:bg-emerald-500 transition-all mt-auto text-white"
//         onClick={() => {
//           // Dispatch the AddItem action with the item details
//           dispatch(
//             AddItem({ id: id, name: name, price: price, image: image, qty: 1 })
//           );
//           toast.success("Item added to cart");
//         }}
//       >
//         Add to dish
//       </button>
//     </div>
//   );
// }

// export default Card;

// // import React from "react";
// // import { GiChickenOven } from "react-icons/gi";
// // import { LuLeafyGreen } from "react-icons/lu";
// // import { useDispatch } from "react-redux";
// // import { toast } from "react-toastify";

// // function Card({ name, image, id, price, type }) {
// //   let dispatch = useDispatch();

// //   return (
// //     <div className="w-[300px] h-[450px] bg-white p-4 rounded-lg shadow-lg flex flex-col gap-3 hover:border-2 border-green-400">
// //       {/* Image */}
// //       <div className="w-[100%] h-[60%] overflow-hidden rounded-lg">
// //         <img src={image} alt="Food" className="object-cover w-full h-full" />
// //       </div>

// //       {/* Content section */}
// //       <div className="flex flex-col justify-between h-[25%] p-2">
// //         {/* Food Name */}
// //         <div className="text-2xl font-semibold text-gray-800">{name}</div>

// //         {/* Price and Type */}
// //         <div className="flex justify-between items-center mt-2 text-sm">
// //           <div className="text-emerald-500 font-bold">Rs {price}/-</div>
// //           <div className="flex items-center text-gray-600">
// //             {type === "veg" ? (
// //               <LuLeafyGreen className="mr-1 text-emerald-500" />
// //             ) : (
// //               <GiChickenOven className="mr-1 text-emerald-500" />
// //             )}
// //             <span className="text-emerald-500 font-semibold">{type}</span>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Button */}
// //       <button
// //         className="w-full bg-emerald-600 p-2 rounded-xl hover:bg-emerald-500 transition-all mt-auto text-white"
// //         onClick={() => {dispatch(AddItem({ id: id, name:name, price:price, image:image, qty:1}));
// //             toast.success("item added")
// //           }
// //       }
// //       >
// //         Add to dish
// //       </button>
// //     </div>
// //   );
// // }

// // export default Card;
