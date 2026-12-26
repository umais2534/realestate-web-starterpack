import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // Import Router, Routes, and Route
import Header from "./components/Header/Header";
import HeroSection from "./components/Hero/HeroSection";
import Partners from "./components/Partners/Partners";
import Residencies from "./components/Residencies/Residencies";
import OurValue from "./components/OurValue/OurValue";
import ContactUs from "./components/ContactUs/ContactUs";
import GetStarted from "./GetStarted/GetStarted";
import Footer from "./components/Footer/Footer";
import ResidencyDetail from "./components/Residencies/ResidencyDetail"; // Import ResidencyDetail
import BookingForm from "./components/Residencies/BookingForm";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Route for the residency list page */}
          <Route path="/" element={
            <>
              <div>
                <div className="white-gradient" />
                <Header />
                <HeroSection />
              </div>
              <Partners />
              <Residencies />
              <OurValue />
              <ContactUs />
              <GetStarted />
              <Footer />
            </>
          } />
          
          <Route path="/residency/:id" element={<ResidencyDetail />} />
          <Route path="/booking" element={<BookingForm />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
