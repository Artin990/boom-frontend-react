import React from "react";
import HeroSlider from "./HeroSlider";
import Categories from "./Categories";
import AmazingOffers from "./AmazingOffers";
import PremiumSubscription from "./PremiumSubscription";
import GiftCards from "./GiftCards";
import CoinGames from "./CoinGames";
import NewArrivals from "./NewArrivals";

export default function Home() {
  return (
    <div className=" animate-fade-in">
      <HeroSlider />
      <Categories />
      <AmazingOffers />
      <img
        className="rounded-3xl py-2 w-[80%] object-center mx-auto block"
        src={`${import.meta.env.BASE_URL}assets/Media/Images/Cover/1.webp`}
        alt=""
      />
      <PremiumSubscription />
      <div className="px-[12%] my-14">
        <div className="grid grid-cols-3 gap-6">
          <div className="rounded-[28px] overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Cover/spotify.png`}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <div className="rounded-[28px] overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Cover/playstation.png`}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <div className="rounded-[28px] overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Cover/youtube.png`}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      <GiftCards />
      <div className="px-[9%] my-14">
        <div className="grid grid-cols-2 gap-6">
          <div className="rounded-[28px] overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Cover/gamingPR.png`}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>

          <div className="rounded-[28px] overflow-hidden">
            <img
              src={`${import.meta.env.BASE_URL}assets/Media/Images/Cover/diskGames.png`}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      <CoinGames />
      <img
        className="rounded-3xl py-2 w-[80%] object-center mx-auto block"
        src={`${import.meta.env.BASE_URL}assets/Media/Images/Cover/2.webp`}
        alt=""
      />
      <NewArrivals />
      <img
        className="rounded-3xl py-2 w-[80%] object-center mx-auto block"
        src={`${import.meta.env.BASE_URL}assets/Media/Images/Cover/3.webp`}
        alt=""
      />
    </div>
  );
}
