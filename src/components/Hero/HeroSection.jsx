import React from "react";
import "./HeroSection.css";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { HiLocationMarker } from "react-icons/hi";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="paddings innerWidth flexCenter hero-container">
      
        <div className="flexColStart hero-left-side">
          
          <div className="hero-title">
            <div className="orange-circle"></div>
            <motion.h1
              initial={{ y: "2rem", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 2, type: "ease-in" }}
            >
              Discover <br /> Most Suitable <br /> Property
            </motion.h1>
          </div>

         
          <div className="flexColStart secondaryText">
            <p>Find a variety of properties that suit you very easily</p>
            <p>Forget all difficulties in finding a residence for you</p>
          </div>

          <div className="flexCenter search-bar-sec">
            <HiLocationMarker color="#4066ff" size={27} />
            <input type="text" placeholder="Enter location" />
            <button className="button">Search</button>
          </div>

          <div className="flexCenter cal">
            {[
              { end: 9000, text: "Premium Product", start: 8800 },
              { end: 2000, text: "Happy Customer", start: 1950 },
              { end: 28, text: "Awards Winning" },
            ].map((stat, index) => (
              <div key={index} className="flexColCenter figures">
                <span>
                  <CountUp
                    start={stat.start || 0}
                    end={stat.end}
                    duration={4}
                  />
                  <span>+</span>
                </span>
                <span className="secondaryText">{stat.text}</span>
              </div>
            ))}
          </div>
        </div>

  
        <div className="flexCenter hero-right">
          <motion.div
            initial={{ x: "7rem", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 2, type: "ease-in" }}
            className="image-container"
          >
            <img src="./img1.png" alt="houses" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
