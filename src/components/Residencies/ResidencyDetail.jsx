import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import data from "../../utils/slider.json";
import "./ResidencyDetail.css";
import Header from "../Header/Header";
import Amenities from "./Amenities";
import { motion } from "framer-motion";

const ResidencyDetail = () => {
  const { id } = useParams(); 
  const residency = data.find((item) => item.id === id); 
  const navigate = useNavigate(); 

  if (!residency) {
    return <p>Residency not found</p>;
  }

  return (
    <>
      <Header minimal />
      <div className="residency-detail">
        <div className="residency-detail-content">
          <motion.div
            initial={{ x: "-10vw", opacity: 0 }} 
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 2, type: "ease-in" }}
          >
            <img
              src={residency.image}
              alt={`${residency.name} visual`}
              className="residency-image"
            />
          </motion.div>
          <div className="residency-detail-info">
            <h2>{residency.name}</h2>
            <p>{residency.detail}</p>
            <div className="residency-price">
              <span style={{ color: "orange" }}>$</span>
              <span>{residency.price}</span>
            </div>
          </div>

          <div className="residency-features">
            <h3>Features</h3>
            <p>{residency.features}</p>
          </div>

          <div className="residency-location">
            <h3>Location</h3>
            <p>{residency.location}</p>
          </div>

          <div className="residency-floor-plans">
            <h3>Floor Plans</h3>
            <motion.div
              initial={{ x: "7rem", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 2, type: "ease-in" }}
            >
              <div className="floor-plans-wrapper">
                {residency.floorPlans.map((floorPlan, idx) => (
                  <div key={idx} className="floor-plans">
                    <img
                      src={floorPlan.image}
                      alt={`Floor plan ${idx + 1}`}
                      className="floor-plan-image"
                    />
                    <p>{floorPlan.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
       
        <div className="residency-amenities">
          <Amenities />
        </div>
      </div>
    </>
  );
};

export default ResidencyDetail;
