import React from "react";
import { Link } from "react-router-dom"; // Import Link for navigation
import data from "../../utils/slider.json";
import { Swiper, SwiperSlide,useSwiper } from "swiper/react";
import "swiper/css";
import "./Residencies.css";
import { sliderSettings } from "../../utils/common";

const Residencies = () => {
  return (
    <section id="residencies" className="r-wrapper">
      <div className="paddings innerWidth r-container">
        <header className="flexColStart r-head">
          <h2 className="orangeText">Best Choices</h2>
          <h3 className="primaryText">Popular Residencies</h3>
        </header>

        <Swiper {...sliderSettings}>
        <SlideNextButton />
          {data.map((item, idx) => (
            <SwiperSlide key={idx}>
              <Link to={`/residency/${item.id}`} className="r-card-link">
                <div className="flexColStart r-card">
                  <img src={item.image} alt={`${item.name}-visual`} />
                  <div className="secondaryText r-price">
                    <span style={{ color: "orange" }}>$</span>
                    <span>{item.price}</span>
                  </div>
                  <h4 className="primaryText">{item.name}</h4>
                  <p className="secondaryText">{item.detail}</p>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default Residencies;
const SlideNextButton = () => {
  const swiper = useSwiper();
  return (
    <div className="flexCenter r-buttons">
      <button onClick={() => swiper.slidePrev()} className="r-prevButton">
        &lt;
      </button>
      <button onClick={() => swiper.slideNext()} className="r-nextButton">
        &gt;
      </button>
    </div>
  );
};

