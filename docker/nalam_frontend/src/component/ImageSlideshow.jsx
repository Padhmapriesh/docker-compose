import React, { useState, useEffect } from "react";
import image1 from "../images/image1.webp";
import image2 from "../images/image2.webp";
import image3 from "../images/image3.webp";
import image4 from "../images/image3.webp";

const images = [image1, image2, image3, image4];

function ImageSlideshow() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  }, []);

  return (
    <div>
      <img
        src={images[currentImageIndex]}
        alt="Slideshow"
        className="slideshow-img"
        style={{ width: "100%", height: "auto" }}
      />
    </div>
  );
}

export default ImageSlideshow;
