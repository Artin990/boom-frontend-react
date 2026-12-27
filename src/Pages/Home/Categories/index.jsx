import fetchData from "../../../Utils/fetchData";
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ThreeDots } from "react-loader-spinner";

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const res = await fetchData("categories");
      const data = await res.json();
      setCategories(data);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="px-4 md:px-[12%] my-8">
      <div className="group flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <img
            src={`${import.meta.env.BASE_URL}assets/Media/Images/Products/Category.svg`}
            alt=""
            className="w-6 h-6"
          />
          <h2 className="text-lg font-bold">دسته ها</h2>
        </div>
        <Link
          to="/categories"
          className="flex items-center text-sm text-gray-400 cursor-pointer group-hover:text-black transition"
        >
          نمایش همه
          <img src="../../../../public/assets/Fonts/SolarAltArrowLeftBoldDuotone.svg" className="w-6 opacity-50 group-hover:opacity-100" alt="" />
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center">
          <ThreeDots height="50" width="5" color="#208FA0" />
        </div>
      ) : (
        <div className="pt-2 flex items-center justify-center gap-4 md:gap-3 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <Link
              to={`/categories?cat=${cat.id}`}
              key={cat.id}
              className="  flex flex-col items-center gap-2 bg-white rounded-2xl px-4 duration-300 md:px-18 py-8 cursor-pointer hover:scale-102  hover:bg-[#D6E6E8] hover:shadow-md transition shrink-0"
            >
              <img
                src={cat.icon}
                alt=""
                className="w-12 h-12 md:w-15 md:h-15"
              />
              <span className="text-sm text-gray-700">{cat.title}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
