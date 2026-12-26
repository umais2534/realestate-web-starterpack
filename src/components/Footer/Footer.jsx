import React from "react";
import "./Footer.css";

const Footer = () => {
  const footerData = {
    logo: "./logo2.png",
    address: "145 New York FL 5467, USA",
    menuItems: ["Properties", "Services", "Products", "About Us"],
  };

  return (
    <div className="footer-wrapper">
      <div className="paddings innerWidth flexCenter footer-container">
        <div className="flexColStart footer-left">
          <img src={footerData.logo} alt="Logo" width={140} />
          <span className="secondaryText">
             Our vision is to make all people <br />
            the best place to live for them.
          </span>
        </div>

        <div className="flexColStart f-right">
          <span className="primaryText">Information</span>
          <span className="secondaryText">{footerData.address}</span>
          <div className="flexCenter footer-menu">
            {footerData.menuItems.map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
