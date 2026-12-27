import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className=" animate-delay-1000 animate-duration-1000 animate-fade-in">
      <div className="mx-4 md:mx-[14%] px-4 md:px-10 py-6 md:py-10 grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/CompleteSecurity.webp`}
              alt=""
              className="w-8 h-8"
            />
            <span className="font-bold text-gray-800 text-sm md:text-base">
              امنیت کامل
            </span>
          </div>
          <span className="text-xs text-gray-500 text-center">
            دارای درگاه امن و مطمئن
          </span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/bestPrice.webp`}
              alt=""
              className="w-8 h-8"
            />
            <span className="font-bold text-gray-800 text-sm md:text-base">
              بهترین قیمت
            </span>
          </div>
          <span className="text-xs text-gray-500 text-center">
            مطمئن باش کف قیمت بازار
          </span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/GoodSupport.webp`}
              alt=""
              className="w-8 h-8"
            />
            <span className="font-bold text-gray-800 text-sm md:text-base">
              پشتیبانی خوب
            </span>
          </div>
          <span className="text-xs text-gray-500 text-center">
            همیشه آنلاینیم
          </span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/FastShipping.webp`}
              alt=""
              className="w-8 h-8"
            />
            <span className="font-bold text-gray-800 text-sm md:text-base">
              ارسال سریع
            </span>
          </div>
          <span className="text-xs text-gray-500 text-center">
            شارژ سریع و فوری
          </span>
        </div>
      </div>

      <div className="bg-black pt-16 md:pt-30 px-4 md:px-[12%]">
        <div className="bg-gray-800 rounded-2xl px-4 md:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-3 mb-10">
          <span className="text-white text-sm text-center md:text-right">
            ما از ساعت ۹ تا ۱۲ پاسخگوی شما هستیم.
          </span>
          <div className="flex items-center gap-3">
            <span className="text-white font-bold">0912345678</span>
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/HeadsetHelp.png`}
              alt=""
              className="w-6 h-6"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-12">
          <div className="flex flex-col gap-4">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/boom-w.webp`}
              alt=""
              className="h-8 w-fit"
            />
            <p className="text-gray-400 text-sm leading-7">
              تهران، خیابان پاسداران، کوچه ۱۲، ساختمان
              <br />
              تست
            </p>
            <div className="flex items-center gap-3 mt-2">
              <a
                href="https://youtube.com"
                className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/Youtube.svg`}
                  alt=""
                  className="w-5 h-5"
                />
              </a>
              <a
                href="https://t.me"
                className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/Telegram.svg`}
                  alt=""
                  className="w-5 h-5"
                />
              </a>
              <a
                href="https://instagram.com"
                className="bg-gray-800 p-2 rounded-lg hover:bg-gray-700 transition"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/Instagram.svg`}
                  alt=""
                  className="w-5 h-5"
                />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold text-lg">دسترسی سریع</h3>
            <div className="flex flex-col gap-3">
              <Link
                to="/auth"
                className="text-gray-400 text-sm hover:text-white transition"
              >
                پنل کاربری
              </Link>
              <a
                href="#"
                className="text-gray-400 text-sm hover:text-white transition"
              >
                پشتیبانی
              </a>
              <Link
                to="/products"
                className="text-gray-400 text-sm hover:text-white transition"
              >
                دسته ها
              </Link>
              <a
                href="#"
                className="text-gray-400 text-sm hover:text-white transition"
              >
                سوالات متداول
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="text-white font-bold text-lg">محبوب ها</h3>
            <div className="flex flex-col gap-3">
              <a
                href="#"
                className="text-gray-400 text-sm hover:text-white transition"
              >
                اشتراک جی پی تی
              </a>
              <a
                href="#"
                className="text-gray-400 text-sm hover:text-white transition"
              >
                سی پی کالاف
              </a>
              <a
                href="#"
                className="text-gray-400 text-sm hover:text-white transition"
              >
                اشتراک کلادی
              </a>
              <a
                href="#"
                className="text-gray-400 text-sm hover:text-white transition"
              >
                سی پی کالاف
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/eNAMAD.png`}
              alt=""
              className="w-20 h-20 object-contain rounded-2xl"
            />
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/eNAMAD.png`}
              alt=""
              className="w-20 h-20 object-contain rounded-2xl"
            />
          </div>
        </div>

        <div className="border-t border-gray-800 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Footer/dev.png`}
              alt=""
              className="w-7 h-7"
            />
            <span className="text-gray-500 text-xs">
              طراحی توسط <br />
              مهدیار منفرد
            </span>
          </div>
          <span className="text-gray-500 text-xs">
            تمامی حقوق برای قالب بوم محفوظ است.
          </span>
        </div>
      </div>
    </footer>
  );
}
