import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function HeroSlider() {
  return (
    <div className="w-auto my-4 px-4 md:px-[10%]">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop={true}
        className="rounded-4xl h-48 sm:h-64 md:h-80 overflow-hidden"
      >
        <SwiperSlide>
          <img
            src={`${import.meta.env.BASE_URL}assets/Media/Images/Home/HeroSlider/1.webp`}
            alt=""
            className="w-full object-cover rounded-4xl h-48 sm:h-64 md:h-80"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src={`${import.meta.env.BASE_URL}assets/Media/Images/Home/HeroSlider/2.webp`}
            alt=""
            className="w-full object-cover rounded-4xl h-48 sm:h-64 md:h-80"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src={`${import.meta.env.BASE_URL}assets/Media/Images/Home/HeroSlider/3.webp`}
            alt=""
            className="w-full object-cover rounded-4xl h-48 sm:h-64 md:h-80"
          />
        </SwiperSlide>
        <SwiperSlide>
          <img
            src={`${import.meta.env.BASE_URL}assets/Media/Images/Home/HeroSlider/4.webp`}
            alt=""
            className="w-full object-cover rounded-4xl h-48 sm:h-64 md:h-80"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
