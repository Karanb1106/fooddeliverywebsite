import React, { useContext, useRef } from "react";
import Nav from "../components/Nav";
import { Categories } from "../Category";
import Card from "../components/Card";
import { food_items } from "../food";
import { dataContext } from "../context/UserContext";
import { RxCross2 } from "react-icons/rx";
import Card2 from "../components/Card2";
import { useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Home = () => {
  const { cate, setCate, input, showCart, setShowCart } =
    useContext(dataContext);
  const foodRef = useRef(null);
  const contactRef = useRef(null);

  const filter = (category) => {
    const categoryLower = category.toLowerCase();
    if (category === "All") setCate(food_items);
    else {
      const filtered = food_items.filter(
        (item) => item.food_category.toLowerCase() === categoryLower
      );
      setCate(filtered);
    }
  };

  const items = useSelector((state) => state.cart);
  const subTotal = items.reduce(
    (total, item) => total + item.qty * item.price,
    0
  );
  const deliveryFee = 20;
  const taxes = (subTotal * 0.5) / 100;
  const total = Math.floor(subTotal + deliveryFee + taxes);

  const handlePlaceOrder = () => {
    toast.success("Order placed successfully!", {
      position: "top-right",
      autoClose: 2000,
      theme: "dark",
      style: {
        backgroundColor: "#28a745",
        borderRadius: "8px",
        padding: "10px 20px",
        fontSize: "16px",
        fontWeight: "bold",
      },
    });
  };

  return (
    <div className="bg-slate-100 w-full min-h-screen">
      <Nav foodRef={foodRef} contactRef={contactRef} />

      {!input && (
        <div className="flex flex-wrap justify-center items-center gap-5 mt-5">
          {Categories.map((item) => (
            <div
              key={item.id}
              onClick={() => filter(item.name)}
              className="w-[110px] h-[120px] bg-white flex flex-col items-center gap-3 p-4 justify-center text-sm font-bold text-gray-600 rounded-md hover:bg-emerald-300 cursor-pointer transition-all"
            >
              {item.icon}
              {item.name}
            </div>
          ))}
        </div>
      )}

      {/* Food items section */}
      <div ref={foodRef} className="flex flex-wrap justify-center gap-5 mt-10">
        {cate.length > 0 ? (
          cate.map((item) => (
            <Card
              key={item.id}
              name={item.food_name}
              image={item.food_image}
              price={item.price}
              id={item.id}
              type={item.food_type}
            />
          ))
        ) : (
          <div className="text-2xl font-semibold text-center text-green-600 pt-8">
            No dish found
          </div>
        )}
      </div>

      {/* Contact Section */}
      <div
        ref={contactRef}
        className="mt-20 text-center bg-white py-10 px-4 shadow-md"
      >
        <h2 className="text-3xl font-bold text-emerald-600 mb-3">Contact Us</h2>
        <p className="text-lg text-gray-700">
          Have questions? We'd love to hear from you.
          <br />
          Email us at{" "}
          <span className="text-emerald-500 font-semibold">
            support@foodie.com Nashik Maharashtra
            Contact No : +91- 902856xxxx
          </span>
        </p>
      </div>

      {/* Footer */}
      <footer className="bg-white text-center py-5 mt-10 border-t">
        <p className="text-emerald-500 font-semibold">
          Foodie@2025 Powered by Kbtians
        </p>
      </footer>

      {/* Cart section */}
      <div
        className={`w-full md:w-[40vw] h-full fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 overflow-auto z-50 ${
          showCart ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between">
          <span className="text-green-500 text-lg font-semibold">
            Order Items
          </span>
          <RxCross2
            className="w-6 h-6 text-green-500 cursor-pointer hover:text-gray-500"
            onClick={() => setShowCart(false)}
          />
        </div>

        {items.length > 0 ? (
          <>
            <div className="mt-6 flex flex-col gap-5">
              {items.map((item) => (
                <Card2
                  key={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  id={item.id}
                  qty={item.qty}
                />
              ))}
            </div>

            <div className="mt-7 border-t pt-5 space-y-3">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal</span>
                <span className="text-green-500">Rs {subTotal} /-</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Delivery Fee</span>
                <span className="text-green-500">Rs {deliveryFee} /-</span>
              </div>
              <div className="flex justify-between text-gray-700">
                <span>Taxes</span>
                <span className="text-green-500">Rs {taxes} /-</span>
              </div>
            </div>

            <div className="flex justify-between text-xl font-semibold mt-5">
              <span>Total</span>
              <span className="text-green-600">Rs {total} /-</span>
            </div>

            <button
              className="w-full bg-emerald-600 text-white mt-6 py-3 rounded-lg hover:bg-emerald-500"
              onClick={handlePlaceOrder}
            >
              Place Order
            </button>
          </>
        ) : (
          <div className="text-center text-2xl text-green-600 font-semibold pt-8">
            Empty Cart
          </div>
        )}
      </div>

      <ToastContainer />
    </div>
  );
};

export default Home;

// import React, { useContext, useState } from "react";
// import Nav from "../components/Nav";
// import { Categories } from "../Category";
// import Card from "../components/Card";
// import { food_items } from "../food";
// import { dataContext } from "../context/UserContext";
// import { RxCross2 } from "react-icons/rx";
// import Card2 from "../components/Card2";
// import { useSelector } from "react-redux";
// import { toast, ToastContainer } from "react-toastify"; // Import toast
// import "react-toastify/dist/ReactToastify.css"; // Import toast styles

// const Home = () => {
//   let { cate, setCate, input, showCart, setShowCart } = useContext(dataContext);

//   // This function filters food items by category
//   function filter(category) {
//     const categoryLowerCase = category.toLowerCase();

//     if (category === "All") {
//       setCate(food_items); // Show all food items
//     } else {
//       let newList = food_items.filter(
//         (item) => item.food_category.toLowerCase() === categoryLowerCase
//       );
//       setCate(newList); // Update the state with the filtered items
//     }
//   }

//   let items = useSelector((state) => state.cart);

//   // Calculate totals
//   let subTotal = items.reduce(
//     (total, item) => total + item.qty * item.price,
//     0
//   );
//   let deliveryFee = 20;
//   let taxes = (subTotal * 0.5) / 100;
//   let total = Math.floor(subTotal + deliveryFee + taxes);

//   // Handle place order and trigger success toast
//   const handlePlaceOrder = () => {
//     toast.success(
//       <div className="flex items-center">
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           className="w-6 h-6 text-white mr-2"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//           strokeWidth="2"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             d="M9 12l2 2l4-4m0 0L9 5m4 4l2 2l4-4m0 0l2 2l-4 4m0 0l-2-2"
//           />
//         </svg>
//         <span className="text-white font-semibold">
//           Order placed successfully!
//         </span>
//       </div>,
//       {
//         position: "top-right",
//         autoClose: 2000, // Delay for auto-close
//         hideProgressBar: true,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true,
//         progress: undefined,
//         theme: "dark", // Dark theme for success
//         style: {
//           backgroundColor: "#28a745", // Green background for success
//           borderRadius: "8px",
//           padding: "10px 20px",
//           fontSize: "16px",
//           fontWeight: "bold",
//         },
//       }
//     );
//   };

//   return (
//     <div className="bg-slate-100 w-full min-h-screen">
//       <Nav />
//       {/* Show Categories only when input is empty */}
//       {!input && (
//         <div className="flex flex-wrap justify-center items-center gap-5 w-[100%]">
//           {Categories.map((item) => {
//             return (
//               <div
//                 key={item.id}
//                 className="w-[110px] h-[120px] bg-white flex flex-col items-center gap-5 p-5 justify-center text-[15px] font-bold text-gray-600 rounded-md hover:bg-emerald-300 cursor-pointer duration-200"
//                 onClick={() => filter(item.name)}
//               >
//                 {item.icon}
//                 {item.name}
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* Food items section */}
//       <div className="flex flex-wrap justify-center gap-5 mt-10 w-full items-center">
//         {cate.length > 1 ? (
//           cate.map((item) => (
//             <Card
//               key={item.id} // Add key prop for each card
//               name={item.food_name}
//               image={item.food_image}
//               price={item.price}
//               id={item.id}
//               type={item.food_type}
//             />
//           ))
//         ) : (
//           <div className="text-2xl font-semibold text-center text-green-600 pt-8">
//             No dish found
//           </div>
//         )}
//       </div>

//       {/* Fixed cart section */}
//       <div
//         className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 overflow-auto ${
//           showCart ? "translate-x-0" : "translate-x-full"
//         }`}
//       >
//         <header className="w-[100%] flex justify-between">
//           <span className="text-green-500 text-[18px] font-semibold">
//             Order items
//           </span>
//           <RxCross2
//             className="w-[30px] h-[20px] text-green-500 text-[18px] font-semibold cursor-pointer hover:text-gray-500"
//             onClick={() => setShowCart(false)} // Close cart with cross button
//           />
//         </header>

//         {items.length > 0 ? (
//           <>
//             <div className="w-full mt-9 flex flex-col gap-7">
//               {items.map((item) => (
//                 <Card2
//                   name={item.name}
//                   price={item.price}
//                   image={item.image}
//                   id={item.id}
//                   qty={item.qty}
//                   key={item.id} // Add a unique key prop for each Card2
//                 />
//               ))}
//             </div>

//             <div className="w-full border-t-2 border-gray-500 mt-7 flex flex-col gap-2 p-8 border-b-2">
//               <div className="w-full flex justify-between items-center">
//                 <span className="text-lg text-gray-600 font-semibold">
//                   Subtotal
//                 </span>
//                 <span className="text-green-500 font-semibold text-lg">
//                   Rs {subTotal} /-
//                 </span>
//               </div>

//               <div className="w-full flex justify-between items-center">
//                 <span className="text-lg text-gray-600 font-semibold">
//                   Delivery Fee
//                 </span>
//                 <span className="text-green-500 font-semibold text-lg">
//                   Rs {deliveryFee} /-
//                 </span>
//               </div>

//               <div className="w-full flex justify-between items-center">
//                 <span className="text-lg text-gray-600 font-semibold">
//                   Taxes
//                 </span>
//                 <span className="text-green-500 font-semibold text-lg">
//                   Rs {taxes} /-
//                 </span>
//               </div>
//             </div>

//             <div className="w-full flex justify-between items-center p-8">
//               <span className="text-2xl text-gray-600 font-semibold">
//                 Total
//               </span>
//               <span className="text-green-500 font-semibold text-2xl">
//                 Rs {total} /-
//               </span>
//             </div>

//             <button
//               className="w-[100%] bg-emerald-600 p-4 rounded-xl hover:bg-emerald-500 transition-all mt-auto text-white"
//               onClick={handlePlaceOrder} // Call handlePlaceOrder on button click
//             >
//               Place Order
//             </button>
//           </>
//         ) : (
//           <div className="text-center text-2xl text-green-600 font-semibold pt-8">
//             Empty Cart
//           </div>
//         )}
//       </div>

//       {/* ToastContainer to show the toast messages */}
//       <ToastContainer />
//     </div>
//   );
// };

// export default Home;

// import React, { useContext } from "react";
// import Nav from "../components/Nav";
// import { Categories } from "../Category";
// import Card from "../components/Card";
// import { food_items } from "../food";
// import { dataContext } from "../context/UserContext";
// import { RxCross2 } from "react-icons/rx";
// import Card2 from "../components/Card2";
// import { useSelector } from "react-redux";
// import { toast, ToastContainer } from "react-toastify"; // Import toast
// import "react-toastify/dist/ReactToastify.css"; // Import toast styles

// const Home = () => {
//   let { cate, setCate, input, showCart, setShowCart } = useContext(dataContext);

//   // This function filters food items by category
//   function filter(category) {
//     const categoryLowerCase = category.toLowerCase();

//     if (category === "All") {
//       setCate(food_items); // Show all food items
//     } else {
//       let newList = food_items.filter(
//         (item) => item.food_category.toLowerCase() === categoryLowerCase
//       );
//       setCate(newList); // Update the state with the filtered items
//     }
//   }

//   let items = useSelector((state) => state.cart);

//   // Calculate totals
//   let subTotal = items.reduce(
//     (total, item) => total + item.qty * item.price,
//     0
//   );
//   let deliveryFee = 20;
//   let taxes = (subTotal * 0.5) / 100;
//   let total = Math.floor(subTotal + deliveryFee + taxes);

//   // Handle place order and trigger success toast
//   const handlePlaceOrder = () => {
//     toast.success(
//       <div className="flex items-center">
//         <svg
//           xmlns="http://www.w3.org/2000/svg"
//           className="w-6 h-6 text-white mr-2"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//           strokeWidth="2"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             d="M9 12l2 2l4-4m0 0L9 5m4 4l2 2l4-4m0 0l2 2l-4 4m0 0l-2-2"
//           />
//         </svg>
//         <span className="text-white font-semibold">
//           Order placed successfully!
//         </span>
//       </div>,
//       {
//         position: "top-right",
//         autoClose: 5000, // Delay for auto-close
//         hideProgressBar: true,
//         closeOnClick: true,
//         pauseOnHover: true,
//         draggable: true,
//         progress: undefined,
//         theme: "dark", // Dark theme for success
//         style: {
//           backgroundColor: "#28a745", // Green background for success
//           borderRadius: "8px",
//           padding: "10px 20px",
//           fontSize: "16px",
//           fontWeight: "bold",
//         },
//       }
//     );
//   };

//   return (
//     <div className="bg-slate-100 w-full min-h-screen">
//       <Nav />
//       {/* Show Categories only when input is empty */}
//       {!input && (
//         <div className="flex flex-wrap justify-center items-center gap-5 w-[100%]">
//           {Categories.map((item) => {
//             return (
//               <div
//                 key={item.id}
//                 className="w-[110px] h-[120px] bg-white flex flex-col items-center gap-5 p-5 justify-center text-[15px] font-bold text-gray-600 rounded-md hover:bg-emerald-300 cursor-pointer duration-200"
//                 onClick={() => filter(item.name)}
//               >
//                 {item.icon}
//                 {item.name}
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* Food items section */}
//       <div className="flex flex-wrap justify-center gap-5 mt-10 w-full items-center">
//         {cate.length > 1 ? (
//           cate.map((item) => (
//             <Card
//               key={item.id} // Add key prop for each card
//               name={item.food_name}
//               image={item.food_image}
//               price={item.price}
//               id={item.id}
//               type={item.food_type}
//             />
//           ))
//         ) : (
//           <div className="text-2xl font-semibold text-center text-green-600 pt-8">
//             No dish found
//           </div>
//         )}
//       </div>

//       {/* Fixed cart section */}
//       <div
//         className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 overflow-auto ${
//           showCart
//             ? "translate-x-0"
//             : "translate-x-full flex flex-col items-center"
//         }`}
//       >
//         <header className="w-[100%] flex justify-between">
//           <span className="text-green-500 text-[18px] font-semibold">
//             Order items
//           </span>
//           <RxCross2
//             className="w-[30px] h-[20px] text-green-500 text-[18px] font-semibold cursor-pointer hover:text-gray-500"
//             onClick={() => setShowCart(false)}
//           />
//         </header>

//         {items.length > 0 ? (
//           <>
//             <div className="w-full mt-9 flex flex-col gap-7">
//               {items.map((item) => (
//                 <Card2
//                   name={item.name}
//                   price={item.price}
//                   image={item.image}
//                   id={item.id}
//                   qty={item.qty}
//                   key={item.id} // Add a unique key prop for each Card2
//                 />
//               ))}
//             </div>

//             <div className="w-full border-t-2 border-gray-500 mt-7 flex flex-col gap-2 p-8 border-b-2">
//               <div className="w-full flex justify-between items-center">
//                 <span className="text-lg text-gray-600 font-semibold">
//                   Subtotal
//                 </span>
//                 <span className="text-green-500 font-semibold text-lg">
//                   Rs {subTotal} /-
//                 </span>
//               </div>

//               <div className="w-full flex justify-between items-center">
//                 <span className="text-lg text-gray-600 font-semibold">
//                   Delivery Fee
//                 </span>
//                 <span className="text-green-500 font-semibold text-lg">
//                   Rs {deliveryFee} /-
//                 </span>
//               </div>

//               <div className="w-full flex justify-between items-center">
//                 <span className="text-lg text-gray-600 font-semibold">
//                   Taxes
//                 </span>
//                 <span className="text-green-500 font-semibold text-lg">
//                   Rs {taxes} /-
//                 </span>
//               </div>
//             </div>

//             <div className="w-full flex justify-between items-center p-8">
//               <span className="text-2xl text-gray-600 font-semibold">
//                 Total
//               </span>
//               <span className="text-green-500 font-semibold text-2xl">
//                 Rs {total} /-
//               </span>
//             </div>

//             <button
//               className="w-[100%] bg-emerald-600 p-4 rounded-xl hover:bg-emerald-500 transition-all mt-auto text-white"
//               onClick={handlePlaceOrder} // Call handlePlaceOrder on button click
//             >
//               Place Order
//             </button>
//           </>
//         ) : (
//           <div className="text-center text-2xl text-green-600 font-semibold pt-8">
//             Empty Cart
//           </div>
//         )}
//       </div>

//       {/* ToastContainer to show the toast messages */}
//       <ToastContainer />
//     </div>
//   );
// };

// export default Home;

// import React, { useContext } from "react";
// import Nav from "../components/Nav";
// import { Categories } from "../Category";
// import Card from "../components/Card";
// import { food_items } from "../food";
// import { dataContext } from "../context/UserContext";
// import { RxCross2 } from "react-icons/rx";
// import Card2 from "../components/Card2";
// import { useSelector } from "react-redux";

// const Home = () => {
//   let { cate, setCate, input, showCart, setShowCart } = useContext(dataContext);

//   // This function filters food items by category
//   function filter(category) {
//     const categoryLowerCase = category.toLowerCase();

//     if (category === "All") {
//       setCate(food_items); // Show all food items
//     } else {
//       let newList = food_items.filter(
//         (item) => item.food_category.toLowerCase() === categoryLowerCase
//       );
//       setCate(newList); // Update the state with the filtered items
//     }
//   }

//   let items = useSelector((state) => state.cart);

//   // Calculate totals
//   let subTotal = items.reduce(
//     (total, item) => total + item.qty * item.price,
//     0
//   );
//   let deliveryFee = 20;
//   let taxes = (subTotal * 0.5) / 100;
//   let total = Math.floor(subTotal + deliveryFee + taxes);

//   return (
//     <div className="bg-slate-100 w-full min-h-screen">
//       <Nav />
//       {/* Show Categories only when input is empty */}
//       {!input && (
//         <div className="flex flex-wrap justify-center items-center gap-5 w-[100%]">
//           {Categories.map((item) => {
//             return (
//               <div
//                 key={item.id}
//                 className="w-[110px] h-[120px] bg-white flex flex-col items-center gap-5 p-5 justify-center text-[15px] font-bold text-gray-600 rounded-md hover:bg-emerald-300 cursor-pointer duration-200"
//                 onClick={() => filter(item.name)}
//               >
//                 {item.icon}
//                 {item.name}
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* Food items section */}
//       <div className="flex flex-wrap justify-center gap-5 mt-10 w-full items-center">
//         {cate.length > 1 ? (
//           cate.map((item) => (
//             <Card
//               key={item.id} // Add key prop for each card
//               name={item.food_name}
//               image={item.food_image}
//               price={item.price}
//               id={item.id}
//               type={item.food_type}
//             />
//           ))
//         ) : (
//           <div className="text-2xl font-semibold text-center text-green-600 pt-8">
//             No dish found
//           </div>
//         )}
//       </div>

//       {/* Fixed cart section */}
//       <div
//         className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 overflow-auto ${
//           showCart
//             ? "translate-x-0"
//             : "translate-x-full flex flex-col items-center"
//         }`}
//       >
//         <header className="w-[100%] flex justify-between ">
//           <span className="text-green-500 text-[18px] font-semibold">
//             Order items
//           </span>
//           <RxCross2
//             className="w-[30px] h-[20px] text-green-500 text-[18px] font-semibold cursor-pointer hover:text-gray-500"
//             onClick={() => setShowCart(false)}
//           />
//         </header>

//         {items.length > 0 ? (
//           <>
//             <div className="w-full mt-9 flex flex-col gap-7">
//               {items.map((item) => (
//                 <Card2
//                   name={item.name}
//                   price={item.price}
//                   image={item.image}
//                   id={item.id}
//                   qty={item.qty}
//                   key={item.id} // Add a unique key prop for each Card2
//                 />
//               ))}
//             </div>

//             <div className="w-full border-t-2 border-gray-500 mt-7 flex flex-col gap-2 p-8 border-b-2">
//               <div className="w-full flex justify-between items-center">
//                 <span className="text-lg text-gray-600 font-semibold">
//                   Subtotal
//                 </span>
//                 <span className="text-green-500 font-semibold text-lg">
//                   Rs {subTotal} /-
//                 </span>
//               </div>

//               <div className="w-full flex justify-between items-center">
//                 <span className="text-lg text-gray-600 font-semibold">
//                   Delivery Fee
//                 </span>
//                 <span className="text-green-500 font-semibold text-lg">
//                   Rs {deliveryFee} /-
//                 </span>
//               </div>

//               <div className="w-full flex justify-between items-center">
//                 <span className="text-lg text-gray-600 font-semibold">
//                   Taxes
//                 </span>
//                 <span className="text-green-500 font-semibold text-lg">
//                   Rs {taxes} /-
//                 </span>
//               </div>
//             </div>

//             <div className="w-full flex justify-between items-center p-8">
//               <span className="text-2xl text-gray-600 font-semibold">
//                 Total
//               </span>
//               <span className="text-green-500 font-semibold text-2xl">
//                 Rs {total} /-
//               </span>
//             </div>

//             <button
//               className="w-[100%] bg-emerald-600 p-4 rounded-xl hover:bg-emerald-500 transition-all mt-auto text-white "
//               onClick={() => {
//                 toast.success("Order Placed...");
//               }}
//             >
//               Place Order
//             </button>
//           </>
//         ) : (
//           <div className="text-center text-2xl text-green-600 font-semibold pt-8">
//             Empty Cart
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Home;
