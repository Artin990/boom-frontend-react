import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import fetchData from "../../../Utils/fetchData";
import { ThreeDots } from "react-loader-spinner";

export default function AmazingOffers() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const result = await fetchData("products?category=گیفت کارت");
      if (result) {
        setProducts(result);
      }
      setLoading(false);
    })();
  }, []);

  return (
    <div className="px-4 md:px-[10%] my-8">
      {loading ? (
        <div className="flex justify-center">
          <ThreeDots height="50" width="50" color="#208FA0" />
        </div>
      ) : (
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex md:flex-col items-center justify-between md:justify-between bg-[#208FA0]/14 rounded-2xl p-4 md:p-6 md:min-w-[160px]">
            <div className="flex md:flex-col items-center gap-2">
              <h2 className="text-lg md:text-2xl font-black text-gray-900">
                پیشنهادات
              </h2>
              <h2 className="text-lg md:text-2xl font-black text-gray-900">
                شگفت انگیز
              </h2>
            </div>
            <Link
              to="/products?category=گیفت کارت"
              className="text-sm text-gray-500 hover:text-black transition flex items-center gap-1 md:mt-6"
            >
              <span>نمایش همه</span>
            </Link>
          </div>

          <div className="flex-1 overflow-hidden">
            <Swiper
              modules={[Autoplay]}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              loop={true}
              spaceBetween={12}
              slidesPerView={2}
              breakpoints={{
                640: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
              }}
            >
              {products.map((product) => (
                <SwiperSlide key={product.id}>
                  <Link to={`/product-details/${product.id}/${product.title}`}>
                    <div className="bg-white rounded-2xl p-4 flex flex-col items-center gap-2 hover:shadow-md transition h-full overflow-hidden min-h-[300px] md:min-h-[400px]">
                      <img
                        src={product.image}
                        alt=""
                        className="w-24 h-24 md:w-[70%] rounded-lg md:h-full object-cover"
                      />

                      <div className="text-center">
                        <p className="text-sm font-bold text-gray-900 leading-6">
                          {product.title.split(" ").slice(0, 2).join(" ")}
                        </p>
                        <p className="text-sm font-bold text-gray-900">
                          {product.title.split(" ").slice(2).join(" ")}
                        </p>
                      </div>

                      <p className="text-xs text-gray-400 text-center">
                        {product.subtitle}
                      </p>

                      <div className="flex flex-col items-end gap-1 w-full mt-auto">
                        {product.discountPercent > 0 && (
                          <div className="flex items-center gap-2">
                            <span className="bg-[#208FA0] text-white text-xs px-2 py-0.5 rounded-full">
                              {product.discountPercent}%
                            </span>
                            <span className="text-gray-400 line-through text-xs">
                              {product.originalPrice?.toLocaleString()}
                            </span>
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-bold text-gray-800">
                            {product.minPrice
                              ? `${product.minPrice?.toLocaleString()} - ${product.maxPrice?.toLocaleString()}`
                              : product.finalPrice?.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </div>
  );
}
