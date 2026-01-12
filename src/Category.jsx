// Category.jsx
import React from "react";
import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { ImSpoonKnife } from "react-icons/im";
import { GiFullPizza, GiHamburger } from "react-icons/gi";
import { CiBowlNoodles } from "react-icons/ci";
CiBowlNoodles


export const Categories = [
  {
    id: 1,
    name: "All",
    icon: <TiThSmallOutline className="w-[60px] h-[60px] text-emerald-600" />,
  },
  {
    id: 2,
    name: "Breakfast",
    icon: (
      <MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-emerald-600" />
    ),
  },
  {
    id: 3,
    name: "Soups",
    icon: <LuSoup className="w-[60px] h-[60px] text-emerald-600" />,
  },
  {
    id: 4,
    name: "Pasta",
    icon: <CiBowlNoodles className="w-[60px] h-[60px] text-emerald-600" />,
  },
  {
    id: 5,
    name: "Main_course",
    icon: <ImSpoonKnife className="w-[60px] h-[60px] text-emerald-600" />,
  },
  {
    id: 6,
    name: "Pizza",
    icon: <GiFullPizza className="w-[60px] h-[60px] text-emerald-600" />,
  },
  {
    id: 7,
    name: "Burger",
    icon: <GiHamburger className="w-[60px] h-[60px] text-emerald-600" />,
  },
];
