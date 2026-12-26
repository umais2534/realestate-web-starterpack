import React from "react";
import './Partners.css';

const Companies = () => {
  const companyLogos = [
    "./p1.png",
    "./p2.png",
    "./p3.png",
    "./p4.png"
  ];

  return (
    <section className="c-wrapper">
      <div className="paddings innerWidth flexCenter c-container">
        {companyLogos.map((logo, index) => (
          <img key={index} src={logo} alt={`company-${index}`} />
        ))}
      </div>
    </section>
  );
};

export default Companies;
