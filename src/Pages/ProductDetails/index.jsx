import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import fetchData from "../../Utils/fetchData";
import { ThreeDots } from "react-loader-spinner";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  useEffect(() => {
    (async () => {
      setLoading(true);
      const result = await fetchData(`products/${id}`);
      if (result) {
        setProduct(result);
      }
      setLoading(false);
    })();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <ThreeDots height="50" width="50" color="#208FA0" />
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="px-4 md:px-[12%] my-8 animate-fade-in">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-[30%]">
          <div className="bg-gray-50 rounded-2xl p-6 flex flex-col items-center gap-4">
            <img src={product.image} alt="" className="w-full object-contain rounded-lg" />
            <div className="text-center">
              <p className="text-lg text-gray-800">
                {product.title.split(" ").slice(0, 2).join(" ")}
              </p>
              <p className="text-lg text-gray-800">
                {product.title.split(" ").slice(2, 4).join(" ")}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[#208FA0] text-sm">{product.brand}</span>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-4">
          <div className="bg-white rounded-2xl p-6 flex flex-col gap-4">
            <h1 className="text-xl  text-gray-800">{product.title}</h1>
            <p className="text-gray-400 text-sm">{product.subtitle}</p>
            <div className="flex items-center gap-2">
              <img
                src={`${import.meta.env.BASE_URL}assets/Media/Images/ProductDetails/heart.png`}
                alt=""
                className="w-5 h-5"
              />
              <span className="text-sm text-gray-600">
                ۱۰۰٪ از کاربران این کالا را دوست داشتند
              </span>
            </div>
            <div className="flex items-center gap-2">
              <img
                src={`${import.meta.env.BASE_URL}assets/Media/Images/ProductDetails/star.png`}
                alt=""
                className="w-5 h-5"
              />
              <span className="text-sm text-gray-600">۱ دیدگاه</span>
            </div>
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-3">
              <img
                src={`${import.meta.env.BASE_URL}assets/Media/Images/ProductDetails/info.png`}
                alt=""
                className="w-5 h-5"
              />
              <span className="text-sm text-gray-500">
                این محصول به صورت گیفت کارت می باشد که بعد از خرید برای شما
                پیامک خواهد شد
              </span>
            </div>
          </div>
        </div>

        <div className="w-full md:w-[22%] flex flex-col gap-4">
          <div className="bg-white rounded-2xl p-6 flex flex-col gap-4">
            <h3 className=" text-gray-800 text-center">مشخصات</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <img
                  src={`${import.meta.env.BASE_URL}assets/Media/Images/ProductDetails/CustomerSatisfaction.png`}
                  alt=""
                  className="w-5 h-5"
                />
                <span>رضایت از خرید</span>
                <span className="text-[#208FA0] text-sm">۱۰۰٪</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <img
                  src={`${import.meta.env.BASE_URL}assets/Media/Images/ProductDetails/delivery.png`}
                  alt=""
                  className="w-5 h-5"
                />
                <span>زمان ارسال</span>
                <span className="text-[#208FA0] text-sm">آنی</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <img
                  src={`${import.meta.env.BASE_URL}assets/Media/Images/ProductDetails/guarantee.png`}
                  alt=""
                  className="w-5 h-5"
                />
                <span>دارای ضمانت</span>
                <span className="text-[#208FA0] text-sm">بله</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <img
                  src={`${import.meta.env.BASE_URL}assets/Media/Images/ProductDetails/inventory.png`}
                  alt=""
                  className="w-5 h-5"
                />
                <span>وضعیت موجودی</span>
                <span className="text-[#208FA0] text-sm">موجود</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2 justify-center">
              <span className="text-xl text-gray-800">
                {product.minPrice
                  ? `${product.minPrice?.toLocaleString()} - ${product.maxPrice?.toLocaleString()}`
                  : product.finalPrice?.toLocaleString()}
              </span>
              <span>تومان</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mt-6">
        <div className="w-full md:w-[75%]">
          <div className="bg-white rounded-2xl p-6">
            <div className="flex items-center gap-6 border-b border-gray-200 pb-4 mb-6 justify-start">
              <button
                onClick={() => setActiveTab("description")}
                className={`text-sm pb-1 transition ${
                  activeTab === "description"
                    ? "text-[#208FA0] border-b-2 border-[#208FA0]"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                توضیحات
              </button>
              <button
                onClick={() => setActiveTab("comments")}
                className={`text-sm pb-1 transition ${
                  activeTab === "comments"
                    ? "text-[#208FA0] border-b-2 border-[#208FA0]"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                نظرات
              </button>
              <button
                onClick={() => setActiveTab("specs")}
                className={`text-sm fo pb-1 transition ${
                  activeTab === "specs"
                    ? "text-[#208FA0] border-b-2 border-[#208FA0]"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                مشخصات
              </button>
            </div>

            {activeTab === "description" && (
              <div className="text-gray-700 text-sm leading-8 whitespace-pre-line">
                {product.description}
              </div>
            )}
            {activeTab === "comments" && (
              <div className="text-gray-500 text-sm text-center py-10">
                هنوز نظری ثبت نشده است.
              </div>
            )}
            {activeTab === "specs" && (
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-gray-500 text-sm">رضایت از خرید</span>
                  <span className="text-gray-800 text-sm">۱۰۰٪</span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-gray-500 text-sm">زمان ارسال</span>
                  <span className="text-gray-800 text-sm">آنی</span>
                </div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <span className="text-gray-500 text-sm">دارای ضمانت</span>
                  <span className="text-gray-800 text-sm">بله</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm">وضعیت موجودی</span>
                  <span className="text-[#208FA0] text-sm">موجود</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="w-full md:w-[25%]">
          <div className="bg-white rounded-2xl p-6 flex flex-col gap-3">
            <h3 className=" text-gray-800">مشخصات</h3>
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <span className="text-gray-500 text-sm">رضایت از خرید :</span>
              <span className="text-gray-800 text-sm">۱۰۰٪</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <span className="text-gray-500 text-sm">زمان ارسال :</span>
              <span className="text-gray-800 text-sm">آنی</span>
            </div>
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <span className="text-gray-500 text-sm">دارای ضمانت :</span>
              <span className="text-gray-800 text-sm">بله</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500 text-sm">وضعیت موجودی</span>
              <span className="text-[#208FA0] text-sm">موجود</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
