import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAuth } from "../../Context/AuthContext";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const [megaMenu, setMegaMenu] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const navigate = useNavigate();
  const { token, handleAuth } = getAuth();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/products?search=${search}`);
    }
  };

  const handleLogout = () => {
    handleAuth(null);
    navigate("/");
  };

  return (
    <header className="w-full relative animate-fade-in z-100">
      <div className="relative flex items-center justify-center overflow-hidden h-14">
        <img
          src={`${import.meta.env.BASE_URL}assets/Media/Images/Navbar/boom.gif`}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      <div className="bg-white px-4 md:px-[12%] py-4 flex items-center justify-between gap-4">
        <Link to="/">
          <img
            src={`${import.meta.env.BASE_URL}assets/Media/Images/Navbar/boom.webp`}
            alt=""
            className="h-8 md:h-11 w-auto"
          />
        </Link>

        <form
          onSubmit={handleSearch}
          className="hidden md:flex items-center border border-gray-200 rounded-xl overflow-hidden flex-1 mx-6 max-w-[50%]"
        >
          <div className="flex items-center flex-1 px-6">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Navbar/search.svg`}
              alt=""
              className="h-8 ml-3 opacity-90"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="دنبال چی هستی؟..."
              className="flex-1 py-3 text-sm outline-none text-right bg-transparent"
            />
          </div>
          <button
            type="submit"
            className="bg-black text-white px-6 py-4 text-sm h-max"
          >
            جستجو
          </button>
        </form>

        <div className="flex items-center gap-4">
          {token ? (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src={`${import.meta.env.BASE_URL}assets/Media/Images/Navbar/User.svg`}
                alt=""
                className="w-6 h-6 md:w-7 md:h-7"
              />
              <div className="hidden md:flex flex-col items-start">
                <span className="text-xs text-gray-400">خروج از</span>
                <span className="text-xs text-gray-700 ">
                  حساب کاربری
                </span>
              </div>
            </button>
          ) : (
            <Link to="/auth" className="flex items-center gap-2 cursor-pointer">
              <img
                src={`${import.meta.env.BASE_URL}assets/Media/Images/Navbar/User.svg`}
                alt=""
                className="w-6 h-6 md:w-7 md:h-7"
              />
              <div className="hidden md:flex flex-col items-start">
                <span className="text-xs text-gray-400">ورود به</span>
                <span className="text-xs text-gray-700 ">
                  حساب کاربری
                </span>
              </div>
            </Link>
          )}

          <button
            className="md:hidden flex flex-col gap-1"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Navbar/Menu.svg`}
              alt=""
              className="w-6 h-6"
            />
          </button>
        </div>
      </div>
      <form
        onSubmit={handleSearch}
        className="md:hidden flex items-center border border-gray-200 mx-4 rounded-xl overflow-hidden mb-2"
      >
        <div className="flex items-center flex-1 px-4">
          <img
            src={`${import.meta.env.BASE_URL}assets/Media/Images/Navbar/search.svg`}
            alt=""
            className="h-6 ml-2 opacity-90"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="دنبال چی هستی؟..."
            className="flex-1 py-2 text-sm outline-none text-right bg-transparent"
          />
        </div>
        <button type="submit" className="bg-black text-white px-4 py-2 text-sm">
          جستجو
        </button>
      </form>

      <div className="hidden md:flex bg-white px-[12%] py-4 items-center gap-14 border-b-2 border-gray-200">
        <div className="relative">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setMegaMenu(!megaMenu)}
          >
            <img
              src={!megaMenu ? `${import.meta.env.BASE_URL}assets/Media/Images/Navbar/Menu.svg` : "../../../public/assets/Fonts/LineMdMenuToCloseTransition.svg"}
              alt=""
              className="w-5 h-5"
            />
            <span className="text-sm">دسته بندی ها</span>
          </div>
          {megaMenu && (
            <div className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 w-56 z-50 py-2">
              <Link
                to="/products"
                onClick={() => setMegaMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/Media/Images/Navbar/GiftCard.svg`}
                  alt=""
                  className="w-5 h-5"
                />
                <span className="text-sm text-gray-700">گیفت کارت</span>
              </Link>
              <Link
                to="/products"
                onClick={() => setMegaMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/Media/Images/Navbar/Coins.svg`}
                  alt=""
                  className="w-5 h-5"
                />
                <span className="text-sm text-gray-700">کوین بازی</span>
              </Link>
              <Link
                to="/products"
                onClick={() => setMegaMenu(false)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/Media/Images/Navbar/Premium.svg`}
                  alt=""
                  className="w-5 h-5"
                />
                <span className="text-sm text-gray-700">اشتراک پریموم</span>
              </Link>
            </div>
          )}
        </div>
        <nav className="mr-16 flex items-start gap-8 text-sm">
          <Link to="/" className="hover:text-black transition">
            خانه
          </Link>
          <Link to="/products" className="hover:text-black transition">
            فروشگاه
          </Link>
          <Link to="/not-found" className="hover:text-black transition">
            تماس با ما
          </Link>
          <Link to="/not-found" className="hover:text-black transition">
            بلاگ
          </Link>
          <Link to="/not-found" className="hover:text-black transition">
            موقعیت های شغلی
          </Link>
          <Link to="/not-found" className="hover:text-black transition">
            سوالات متداول
          </Link>
        </nav>
      </div>

      {mobileMenu && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4 flex flex-col gap-4">
          <Link
            to="/"
            onClick={() => setMobileMenu(false)}
            className="text-sm text-gray-700 py-2 border-b border-gray-100"
          >
            خانه
          </Link>
          <Link
            to="/products"
            onClick={() => setMobileMenu(false)}
            className="text-sm text-gray-700 py-2 border-b border-gray-100"
          >
            فروشگاه
          </Link>
          <Link
            to="/products"
            onClick={() => setMobileMenu(false)}
            className="text-sm text-gray-700 py-2 border-b border-gray-100"
          >
            گیفت کارت
          </Link>
          <Link
            to="/products"
            onClick={() => setMobileMenu(false)}
            className="text-sm text-gray-700 py-2 border-b border-gray-100"
          >
            کوین بازی
          </Link>
          <Link
            to="/products"
            onClick={() => setMobileMenu(false)}
            className="text-sm text-gray-700 py-2 border-b border-gray-100"
          >
            اشتراک پریموم
          </Link>
          <Link
            to="/not-found"
            onClick={() => setMobileMenu(false)}
            className="text-sm text-gray-700 py-2 border-b border-gray-100"
          >
            تماس با ما
          </Link>
          <Link
            to="/not-found"
            onClick={() => setMobileMenu(false)}
            className="text-sm text-gray-700 py-2 border-b border-gray-100"
          >
            بلاگ
          </Link>
          <Link
            to="/not-found"
            onClick={() => setMobileMenu(false)}
            className="text-sm text-gray-700 py-2"
          >
            سوالات متداول
          </Link>
        </div>
      )}
    </header>
  );
}
