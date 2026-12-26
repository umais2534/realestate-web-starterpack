import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom"; 
import { BiMenuAltRight } from "react-icons/bi";
import { FaArrowLeft } from "react-icons/fa"; 
import "./Header.css";

const Header = ({ minimal }) => {
  const [drawerOpened, setDrawerOpened] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const menuRef = useRef();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setDrawerOpened(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);


  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.querySelector('.hero-section');
      const heroRect = heroSection?.getBoundingClientRect();

      if (heroRect?.top <= 0) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isBookingPage = location.pathname === "/booking"; 

  if (minimal) {
    return (
      <section className="header-wrap">
        <div className="flexCenter innerWidth paddings h-container">
          <img src="/logo.png" alt="logo" width={100} />
          {!isBookingPage && ( 
            <button
              className="booking-button"
              onClick={() => navigate("/booking")}
            >
              Book Now
            </button>
          )}
          <button
            className="back-button"
            onClick={() => navigate(-1)} 
          >
            <FaArrowLeft style={{ marginRight: "5px",paddingTop:"3px" }} /> 
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className={`header-wrap ${isSticky ? "sticky" : ""}`}>
      <div className="flexCenter innerWidth paddings h-container">
        <img src="/logo.png" alt="logo" width={100} />
        <div
          ref={menuRef}
          className="flexCenter headers-menu"
          style={{
            right: drawerOpened ? "0" : "-100%",
          }}
        >
          <a href="#residencies">Residencies</a>
          <a href="#value">Our Value</a>
          <a href="#contact-us">Contact Us</a>
          <a href="#get-started">Get Started</a>
          <button className="button">Contact</button>
        </div>
        <div
          className="menu-logo"
          onClick={() => setDrawerOpened((prev) => !prev)}
        >
          <BiMenuAltRight size={30} />
        </div>
      </div>
    </section>
  );
};

export default Header;
