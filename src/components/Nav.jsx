import React, { useContext, useEffect, useState } from "react";
import { MdNoFood, MdOutlineShoppingBag } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { GiHamburgerMenu } from "react-icons/gi";
import { dataContext } from "../context/UserContext";
import { food_items } from "../food";
import { useSelector } from "react-redux";

function Nav({ foodRef, contactRef }) {
  const { input, setInput, cate, setCate, showCart, setShowCart } =
    useContext(dataContext);
  const items = useSelector((state) => state.cart);
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  // Search filter
  useEffect(() => {
    if (input.trim() !== "") {
      let newList = food_items.filter((item) =>
        item.food_name.toLowerCase().includes(input.toLowerCase())
      );
      setCate(newList);
    } else {
      setCate(food_items);
    }
  }, [input, setCate]);

  return (
    <>
      <div className="w-full h-[80px] flex justify-between items-center px-4 md:px-8 bg-white shadow-md fixed top-0 z-50">
        {/* Logo */}
        <div className="w-[120px] h-[50px] bg-white flex items-center justify-start px-3 rounded-md shadow-md">
          <MdNoFood className="w-[30px] h-[30px] text-emerald-500" />
          {/* Title */}
          <h1 className="ml-2 text-xl font-semibold text-emerald-500">
            Foodie
          </h1>
        </div>

        {/* Search Bar (visible on both mobile and desktop) */}
        <form
          className="flex w-[55%] h-[40px] bg-white items-center px-3 gap-3 shadow rounded-md"
          onSubmit={(e) => e.preventDefault()}
        >
          <IoIosSearch className="text-emerald-500 text-lg" />
          <input
            type="text"
            placeholder="Search..."
            className="w-full outline-none text-[15px]"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </form>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-5 items-center">
          <button
            className="text-gray-700 hover:text-emerald-600"
            onClick={() => scrollToSection(foodRef)}
          >
            About Us
          </button>
          <button
            className="text-gray-700 hover:text-emerald-600"
            onClick={() => scrollToSection(contactRef)}
          >
            Contact Us
          </button>
        </div>

        <div className="flex items-center gap-3">
          {/* Cart */}
          <div
            className="w-[50px] h-[50px] bg-white flex items-center justify-center rounded-md shadow-xl relative cursor-pointer"
            onClick={() => setShowCart(true)}
          >
            <MdOutlineShoppingBag className="w-[28px] h-[28px] text-emerald-500" />
            <span className="absolute -top-1 -right-1 text-white text-[12px] bg-emerald-500 w-5 h-5 flex items-center justify-center rounded-full">
              {items.length}
            </span>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <GiHamburgerMenu
              className="text-3xl text-emerald-600 cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
            />
          </div>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="absolute top-[80px] right-0 w-[160px] bg-white shadow-lg rounded-b-lg flex flex-col items-center py-3 z-50">
            <button
              className="text-gray-700 py-2 w-full text-center hover:bg-emerald-50"
              onClick={() => scrollToSection(foodRef)}
            >
              About Us
            </button>
            <button
              className="text-gray-700 py-2 w-full text-center hover:bg-emerald-50"
              onClick={() => scrollToSection(contactRef)}
            >
              Contact Us
            </button>
          </div>
        )}
      </div>

      {/* Navbar ke liye margin add kiya */}
      <div className="h-[80px]"></div>
    </>
  );
}

export default Nav;

// import React, { useContext } from "react";
// import { MdNoFood, MdOutlineShoppingBag } from "react-icons/md";
// import { IoIosSearch } from "react-icons/io";
// import { dataContext } from "../context/UserContext";
// import { useSelector } from "react-redux";

// const Nav = ({ foodRef, contactRef }) => {
//   const { input, setInput, showCart, setShowCart } = useContext(dataContext);
//   const items = useSelector((state) => state.cart);

//   const scrollToSection = (ref) => {
//     if (ref.current) {
//       ref.current.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return (
//     <nav className="w-full px-4 md:px-10 py-5 bg-white flex justify-between items-center shadow-md sticky top-0 z-50">
//       <div className="flex items-center gap-2">
//         <MdNoFood className="text-3xl text-emerald-500" />
//         <h1 className="text-xl font-bold text-emerald-600">Foodie</h1>
//       </div>

//       <div className="flex gap-5 items-center">
//         <button
//           className="text-gray-700 hover:text-emerald-600"
//           onClick={() => scrollToSection(foodRef)}
//         >
//           About Us
//         </button>
//         <button
//           className="text-gray-700 hover:text-emerald-600"
//           onClick={() => scrollToSection(contactRef)}
//         >
//           Contact Us
//         </button>
//       </div>

//       <form
//         className="w-[45%] md:w-[35%] h-[45px] bg-white flex items-center px-5 gap-5 shadow-md rounded-md"
//         onSubmit={(e) => e.preventDefault()}
//       >
//         <IoIosSearch className="inline w-[20px] h-[20px] text-emerald-500" />
//         <input
//           type="text"
//           placeholder="Search items..."
//           className="w-full outline-none text-[17px] md:text-[20px]"
//           onChange={(e) => setInput(e.target.value)}
//           value={input}
//         />
//       </form>

//       <button onClick={() => setShowCart(!showCart)} className="relative">
//         <MdOutlineShoppingBag className="text-2xl text-emerald-600" />
//         {items.length > 0 && (
//           <span className="absolute -top-2 -right-2 text-white bg-red-600 text-xs rounded-full px-1">
//             {items.length}
//           </span>
//         )}
//       </button>
//     </nav>
//   );
// };

// export default Nav;

// import React, { useContext } from "react";
// import { MdNoFood, MdOutlineShoppingBag } from "react-icons/md";
// import { IoIosSearch } from "react-icons/io";
// import { dataContext } from "../context/UserContext";
// import { useSelector } from "react-redux";

// const Nav = ({ foodRef, contactRef }) => {
//   const { input, setInput, showCart, setShowCart } = useContext(dataContext);
//   const items = useSelector((state) => state.cart);

//   const scrollToSection = (ref) => {
//     if (ref.current) {
//       ref.current.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return (
//     <nav className="w-full px-4 md:px-10 py-5 bg-white flex justify-between items-center shadow-md sticky top-0 z-50">
//       <div className="flex items-center gap-2">
//         <MdNoFood className="text-3xl text-emerald-500" />
//         <h1 className="text-xl font-bold text-emerald-600">Foodie</h1>
//       </div>

//       <div className="flex gap-5 items-center">
//         <button
//           className="text-gray-700 hover:text-emerald-600"
//           onClick={() => scrollToSection(foodRef)}
//         >
//           About Us
//         </button>
//         <button
//           className="text-gray-700 hover:text-emerald-600"
//           onClick={() => scrollToSection(contactRef)}
//         >
//           Contact Us
//         </button>
//       </div>

//          <form
//           className="w-[45%] md:w-[35%] h-[45px] bg-white transparent flex items-center px-5 gap-5 shadow-md rounded-md"
//           onSubmit={(e) => e.preventDefault()}
//         >
//           <IoIosSearch className="inline w-[20px] h-[20px] text-emerald-500" />
//           <input
//             type="text"
//             placeholder="Search items..."
//             className="w-full outline-none text-[17px] md:text-[20px]"
//             onChange={(e) => setInput(e.target.value)}
//             value={input}
//           />
//         </form>

//         <button onClick={() => setShowCart(!showCart)} className="relative">
//           <MdOutlineShoppingBag className="text-2xl text-emerald-600" />
//           {items.length > 0 && (
//             <span className="absolute -top-2 -right-2 text-white bg-red-600 text-xs rounded-full px-1">
//               {items.length}
//             </span>
//           )}
//         </button>
//       </div>
//     </nav>
//   );
// };

// export default Nav;

// import React, { useContext, useEffect, useRef } from "react";
// import { MdNoFood, MdOutlineShoppingBag } from "react-icons/md";
// import { IoIosSearch } from "react-icons/io";
// import { dataContext } from "../context/UserContext";
// import { food_items } from "../food";
// import { useSelector } from "react-redux";

// function Nav() {
//   const { input, setInput, cate, setCate, showCart, setShowCart } =
//     useContext(dataContext);

//   // References for scrolling
//   const aboutRef = useRef(null);
//   const contactRef = useRef(null);

//   // Search food items
//   useEffect(() => {
//     if (input) {
//       const newlist = food_items.filter((item) =>
//         item.food_name.toLowerCase().includes(input.toLowerCase())
//       );
//       setCate(newlist);
//     } else {
//       setCate(food_items);
//     }
//   }, [input, setCate]);

//   // Get cart items
//   const items = useSelector((state) => state.cart);

//   // Scroll functions
//   const scrollToSection = (ref) => {
//     if (ref && ref.current) {
//       ref.current.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   return (
//     <>
//       <div className="w-full h-[100px] bg-white flex justify-between items-center px-5 md:px-8 shadow-md fixed z-50">
//         {/* Logo and Brand */}
//         <div className="flex items-center gap-3">
//           <div className="w-[60px] h-[60px] bg-white flex items-center justify-center rounded-md shadow-xl">
//             <MdNoFood className="w-[30px] h-[30px] text-emerald-500" />
//           </div>
//           <h1 className="text-2xl font-bold text-emerald-600">Foodie</h1>
//         </div>

//         {/* Navigation Buttons */}
//         <div className="hidden md:flex gap-5 text-emerald-500 font-semibold">
//           <button onClick={() => setCate(food_items)}>Home</button>
//           <button onClick={() => scrollToSection(aboutRef)}>About Us</button>
//           <button onClick={() => scrollToSection(contactRef)}>
//             Contact Us
//           </button>
//         </div>

//         {/* Search Bar */}
//         <form
//           className="w-[45%] md:w-[35%] h-[45px] bg-white transparent flex items-center px-5 gap-5 shadow-md rounded-md"
//           onSubmit={(e) => e.preventDefault()}
//         >
//           <IoIosSearch className="inline w-[20px] h-[20px] text-emerald-500" />
//           <input
//             type="text"
//             placeholder="Search items..."
//             className="w-full outline-none text-[17px] md:text-[20px]"
//             onChange={(e) => setInput(e.target.value)}
//             value={input}
//           />
//         </form>

//         {/* Cart Icon */}
//         <div
//           className="w-[60px] h-[60px] bg-white flex items-center justify-center rounded-md shadow-xl relative cursor-pointer"
//           onClick={() => setShowCart(true)}
//         >
//           <MdOutlineShoppingBag className="w-[30px] h-[30px] text-emerald-500" />
//           <span className="absolute top-0 right-2 text-emerald-500 font-bold text-[18px]">
//             {items.length > 0 ? items.length : 0}
//           </span>
//         </div>
//       </div>

//     </>
//   );
// }

// export default Nav;

// import React, { useContext, useEffect } from "react";
// import { MdNoFood, MdOutlineShoppingBag } from "react-icons/md";
// import { IoIosSearch } from "react-icons/io";
// import { dataContext } from "../context/UserContext";
// import { food_items } from "../food";
// import { useSelector } from "react-redux";

// function Nav({ foodRef, contactRef }) {
//   const { input, setInput, cate, setCate, showCart, setShowCart } =
//     useContext(dataContext);

//   const items = useSelector((state) => state.cart);

//   const scrollToSection = (ref) => {
//     if (ref && ref.current) {
//       ref.current.scrollIntoView({ behavior: "smooth" });
//     }
//   };

//   // Search for food items when input changes
//   useEffect(() => {
//     if (input) {
//       let newList = food_items.filter((item) =>
//         item.food_name.toLowerCase().includes(input.toLowerCase())
//       );
//       setCate(newList);
//     } else {
//       setCate(food_items); // Show all items if input is empty
//     }
//   }, [input, setCate]);

//   return (
//     <div className="w-full h-[100px] flex justify-between items-center px-5 md:px-8 bg-white shadow-md sticky top-0 z-50">
//       {/* Logo */}
//       <div className="w-[60px] h-[60px] bg-white flex items-center justify-center rounded-md shadow-xl">
//         <MdNoFood className="w-[30px] h-[30px] text-emerald-500" />
//       </div>

//       {/* Navigation Links */}
//       <div className="flex gap-5 items-center">
//         <button
//           className="text-gray-700 hover:text-emerald-600"
//           onClick={() => scrollToSection(foodRef)}
//         >
//           About Us
//         </button>
//         <button
//           className="text-gray-700 hover:text-emerald-600"
//           onClick={() => scrollToSection(contactRef)}
//         >
//           Contact Us
//         </button>
//       </div>

//       {/* Search Bar */}
//       <form
//         className="w-[45%] md:w-[50%] h-[45px] bg-white flex items-center px-5 gap-5 shadow-md rounded-md"
//         onSubmit={(e) => e.preventDefault()}
//       >
//         <IoIosSearch className="w-[20px] h-[20px] text-emerald-500" />
//         <input
//           type="text"
//           placeholder="Search items..."
//           className="w-full outline-none text-[17px] md:text-[20px]"
//           onChange={(e) => setInput(e.target.value)}
//           value={input}
//         />
//       </form>

//       {/* Cart Icon */}
//       <div
//         className="w-[60px] h-[60px] bg-white flex items-center justify-center rounded-md shadow-xl relative cursor-pointer"
//         onClick={() => setShowCart(true)}
//       >
//         <MdOutlineShoppingBag className="w-[30px] h-[30px] text-emerald-500" />
//         <span className="absolute top-0 right-2 text-emerald-500 font-bold text-[18px]">
//           {items.length > 0 ? items.length : 0}
//         </span>
//       </div>
//     </div>
//   );
// }

// export default Nav;

// import React, { useContext, useEffect } from "react";
// import { MdNoFood } from "react-icons/md";
// import { IoIosSearch } from "react-icons/io";
// import { MdOutlineShoppingBag } from "react-icons/md";
// import { dataContext } from "../context/UserContext";
// import { food_items } from "../food";
// import { useSelector } from "react-redux";
// function Nav() {
//   let { input, setInput, cate, setCate , showCart, setShowCart} = useContext(dataContext);
//   useEffect(() => {
//     let newlist = food_items.filter(
//       (item) =>
//         item.food_name.includes(input) ||
//         item.food_name.toLowerCase().includes(input)
//     );
//     setCate(newlist);
//   }, [input]);

//   let items = useSelector((state) => state.cart);

//   return (
//     <div className="w-full h-[100px] flex justify-between items-center px-5 md:px-8">
//       <div className="w-[60px] h-[60px] bg-white flex items-center justify-center rounded-md shadow-xl">
//         <MdNoFood className="w-[30px] h-[30px] text-emerald-500" />
//         {/* <h1 className='flex'>Foodie</h1> */}
//       </div>

//       <form
//         className="w-[45%] md:w-[70%] h-[45px] bg-white transparent flex items-center px-5 gap-5 shadow-md rounded-md"
//         OnSubmit={(e) => e.preventDefault()}
//       >
//         <IoIosSearch className="inline w-[20px] h-[20px] text-emerald-500" />
//         <input
//           type="text"
//           placeholder="Search items..."
//           className="w-full outline-none text-[17px] md:text-[20px]"
//           onChange={(e) => setInput(e.target.value)}
//           value={input}
//         />
//       </form>

//       <div className="w-[60px] h-[60px] bg-white flex items-center justify-center rounded-md shadow-xl relative cursor-pointer" onClick={()=> {
//         setShowCart(true)
//       }}>
//         <MdOutlineShoppingBag className="w-[30px] h-[30px] text-emerald-500" />
//         <span className="absolute top-0 right-2 text-emerald-500 font-bold text-[18px]">
//           {items.length}
//         </span>
//       </div>
//     </div>
//   );
// }

// export default Nav;
