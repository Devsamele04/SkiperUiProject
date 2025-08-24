import React from "react";
import { CardCarousel } from "../ui/card-carousel";

const CardCarouselimg = () => {
  const images = [
    { src: "/images/card1.png", alt: "Image 1" },
    { src: "/images/card2.png", alt: "Image 2" },
    { src: "/images/card3.png", alt: "Image 3" },
  ];

  return (
    <div>
      <CardCarousel images={images} autoplayDelay={2000} />
    </div>
  );
};

export default CardCarouselimg;
