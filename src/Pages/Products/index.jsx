import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import fetchData from "../../Utils/fetchData";
import { ThreeDots } from "react-loader-spinner";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const result = await fetchData("products");
      if (result) {
        setProducts(result);
      }
      setLoading(false);
    })();
  }, []);

  return (
    <div className="px-4 md:px-[12%] my-8 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-xl font-bold text-gray-800">
          محصولات ({products.length} محصول)
        </h1>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <ThreeDots height="50" width="50" color="#208FA0" />
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/product-details/${product.id}/${product.title}`}
            >
              <div className="bg-white rounded-2xl overflow-hidden duration-300 hover:shadow-md transition hover:scale-103">
                <div className="relative">
                  <img
                    src={product.image}
                    alt=""
                    className="w-full h-full object-fit-cover"
                  />
                </div>
                <div className="p-4 flex flex-col gap-2">
                  <p className="text-sm text-gray-700">{product.subtitle}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex flex-col gap-1">
                      {product.discountPercent > 0 && (
                        <div className="flex items-center gap-2">
                          <span className="bg-[#208FA0] text-white text-xs px-2 py-0.5 rounded-full">
                            {product.discountPercent.toLocaleString("fa-ir")}%
                          </span>
                          <span className="text-gray-400 line-through text-xs">
                            {product.originalPrice?.toLocaleString("fa-ir")}
                          </span>
                        </div>
                      )}
                      <span className="text-sm font-bold text-gray-800">
                        {product.minPrice
                          ? `${product.minPrice?.toLocaleString("fa-ir")} - ${product.maxPrice?.toLocaleString("fa-ir")}`
                          : product.finalPrice?.toLocaleString("fa-ir")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
