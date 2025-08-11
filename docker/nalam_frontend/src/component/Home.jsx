import React from "react";
import ImageSlideshow from "./ImageSlideshow";
const Home = () => {
  return (
    <div id="home" className="home">
      <div className="left-column">
        <ImageSlideshow />
      </div>
      <div className="right-column">
        <span>A HEALTHY SIP! </span>
        Ya! It’s cup of tea, let’s be fresh and cherish every moment in each
        sip. It’s refreshing burst and where there is tea, there is always
        freshness …
      </div>
    </div>
  );
};

export default Home;
