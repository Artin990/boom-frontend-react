import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 animate-fade-in">
      <h1 className="text-9xl font-black text-[#208FA0]">404</h1>
      <h2 className="text-2xl font-bold text-gray-800">
        صفحه مورد نظرت پیدا نشد
      </h2>
      <p className="text-gray-500 text-sm">
        صفحه‌ای که دنبالش می‌گردی وجود نداره یا شایدم حذف شده!
      </p>
      <Link
        to="/"
        className="bg-[#208FA0] text-white px-6 py-3 rounded-xl transition"
      >
        برگشت به خانه
      </Link>
    </div>
  );
}
