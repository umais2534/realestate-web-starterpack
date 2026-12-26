import React, { useState } from "react";
import "./ContactUs.css";
import { MdCall } from "react-icons/md";
import { BsFillChatDotsFill } from "react-icons/bs";
import { HiChatBubbleBottomCenter } from "react-icons/hi2";

const Contact = () => {
  const [isPopupVisible, setPopupVisible] = useState(false);
  const [message, setMessage] = useState("");

  const handleSendMessage = async () => {
    if (!message) return alert("Please enter a message!");

    try {
      const response = await fetch("http://localhost:5000/api/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      if (response.ok) {
        alert("Message sent successfully!");
        setMessage("");
        setPopupVisible(false);
      } else {
        const errorData = await response.json();
        alert(errorData.error || "Failed to send the message!");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      alert("An error occurred. Please try again.");
    }
  };

  const openWhatsApp = (predefinedMessage) => {
    const phoneNumber = "+923260137494"; // Replace with your WhatsApp number
    const message = encodeURIComponent(predefinedMessage);
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, "_blank");
  };

  return (
    <section id="contact-us" className="c-wrapper">
      <div className="paddings innerWidth flexCenter c-container">
        <div className="flexColStart c-left">
          <span className="orangeText">Our Contact Us</span>
          <span className="primaryText">Easy to contact us</span>
          <p className="secondaryText">
            Our team is always ready to assist you with the best services possible. We believe in creating a comfortable living space that enhances your lifestyle.
          </p>

          <div className="flexColStart contactModes">
            {/* First row */}
            <div className="flexStart row">
              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <MdCall size={25} />
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">Phone Support</span>
                    <span className="secondaryText">021 123 145 14</span>
                  </div>
                </div>
                <div
                  className="flexCenter button"
                  onClick={() => openWhatsApp("Hello, I need phone support.")}
                >
                  Call Us
                </div>
              </div>

              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <BsFillChatDotsFill size={25} />
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">Live Chat</span>
                    <span className="secondaryText">021 123 145 14</span>
                  </div>
                </div>
                <div
                  className="flexCenter button"
                  onClick={() => openWhatsApp("Hello, I would like to start a live chat.")}
                >
                  Start Chat
                </div>
              </div>
            </div>
            <div className="flexStart row">
              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <BsFillChatDotsFill size={25} />
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">Video Call</span>
                    <span className="secondaryText">021 123 145 14</span>
                  </div>
                </div>
                <div
                  className="flexCenter button"
                  onClick={() => openWhatsApp("Hello, I would like to initiate a video call.")}
                >
                  Initiate Video Call
                </div>
              </div>

              <div className="flexColCenter mode">
                <div className="flexStart">
                  <div className="flexCenter icon">
                    <HiChatBubbleBottomCenter size={25} />
                  </div>
                  <div className="flexColStart detail">
                    <span className="primaryText">Send a Message</span>
                    <span className="secondaryText">021 123 145 14</span>
                  </div>
                </div>
                <div
                  className="flexCenter button"
                  onClick={() => setPopupVisible(true)}
                >
                  Message Us
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flexEnd c-right">
          <div className="image-container">
            <img src="./img4.jpg" alt="Contact Us Image" />
          </div>
        </div>
      </div>

      {/* Popup for sending message */}
      {isPopupVisible && (
        <div className="popup">
          <div className="popup-content">
            <h3>Send a Message</h3>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
            />
            <div className="popup-actions">
              <button onClick={handleSendMessage}>Send</button>
              <button onClick={() => setPopupVisible(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;
