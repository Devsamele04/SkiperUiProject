"use client";
import Aiinput from "@/components/HomeCards/Aiinput";
import CardCarouselimg from "@/components/HomeCards/CardCarouselimg";
import Flipper from "@/components/HomeCards/Flipper";
import SpecialCard from "@/components/HomeCards/SpecialCard";
import ThemeChange from "@/components/HomeCards/ThemeChange";
import HeroContent from "@/components/LandingPage/HeroContent";
import Navbar from "@/components/Navbar/Navbar";
import React from "react";

const page = () => {
  return (
    <div>
      <Navbar />
      <HeroContent />
      <CardCarouselimg />
      <SpecialCard />
      <Aiinput />
      <ThemeChange />
      <Flipper />
    </div>
  );
};

export default page;
