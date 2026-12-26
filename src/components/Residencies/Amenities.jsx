import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarAlt,
  faParking,
  faWindowMaximize,
  faSnowflake,
  faFire,
  faPlug,
  faTrash,
  faRulerCombined,
  faLayerGroup,
  faCouch,
  faEllipsisH,
  faBed,
  faBath,
  faUserTie,
} from "@fortawesome/free-solid-svg-icons";
import "./Amenities.css";

const Amenities = () => {

  const [showMore, setShowMore] = useState(false);

  const toggleViewMore = () => {
    setShowMore(!showMore);
  };

  return (
    <div className="amenities-container">
      <h3>Amenities</h3>
      <div className="amenities-content">
        <div className="amenities-category">
          <h4>Main Features</h4>
          <ul className="amenities-list">
            <li>
              <FontAwesomeIcon icon={faCalendarAlt} /> Built in year: 2024
            </li>
            <li>
              <FontAwesomeIcon icon={faParking} /> Parking Spaces: 4
            </li>
            <li>
              <FontAwesomeIcon icon={faWindowMaximize} /> Double Glazed Windows
            </li>
            <li>
              <FontAwesomeIcon icon={faSnowflake} /> Central Air Conditioning
            </li>
            <li>
              <FontAwesomeIcon icon={faFire} /> Central Heating
            </li>
            <li>
              <FontAwesomeIcon icon={faPlug} /> Electricity Backup
            </li>
            <li>
              <FontAwesomeIcon icon={faTrash} /> Waste Disposal
            </li>
            <li>
              <FontAwesomeIcon icon={faRulerCombined} /> Flooring
            </li>
            <li>
              <FontAwesomeIcon icon={faLayerGroup} /> Floors: 2
            </li>
            <li>
              <FontAwesomeIcon icon={faCouch} /> Furnished
            </li>
            {showMore && (
              <li>
                <FontAwesomeIcon icon={faEllipsisH} /> Other Main Features
              </li>
            )}
          </ul>
        </div>
        <div className="amenities-summary">
          <ul className="summary-list">
            <li>
              <FontAwesomeIcon icon={faBed} /> Bedrooms: 6
            </li>
            <li>
              <FontAwesomeIcon icon={faBath} /> Bathrooms: 7
            </li>
            <li>
              <FontAwesomeIcon icon={faUserTie} /> Servant Quarters: 2
            </li>
          </ul>
        </div>
      </div>
      <div className="view-more">
        <a href="#more" onClick={toggleViewMore}>
          {showMore ? "View Less" : "View More"}
        </a>
      </div>
    </div>
  );
};

export default Amenities;
