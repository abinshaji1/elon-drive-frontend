import React from "react";
import { FaInstagram, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

function Contact() {
    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Contact Us</h1>
                <p>Have questions or want to schedule a test drive? Get in touch with us.</p>
            </div>

            <div className="contact-grid">
                {/* Location Card */}
                <div className="contact-card-item">
                    <div className="contact-icon-wrapper">
                        <FaMapMarkerAlt />
                    </div>
                    <h3>Our Showroom</h3>
                    <span>
                        Piravom, Ernakulam,<br />
                        Near Mammalassery Jacobite Church
                    </span>
                    <a
                        href="https://maps.google.com/?q=Mammalassery+Jacobite+Church,+Piravom,+Kerala"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Get Directions
                    </a>
                </div>

                {/* Phone Card */}
                <div className="contact-card-item">
                    <div className="contact-icon-wrapper">
                        <FaPhone />
                    </div>
                    <h3>Call Us</h3>
                    <span>Available daily for inquiries</span>
                    <a href="tel:+918848984153">+91 8848984153</a>
                </div>

                {/* Instagram Card */}
                <div className="contact-card-item">
                    <div className="contact-icon-wrapper">
                        <FaInstagram />
                    </div>
                    <h3>Follow Us</h3>
                    <span>Get updates on new inventory</span>
                    <a
                        href="https://www.instagram.com/elondrive_/"
                        target="_blank"
                        rel="noreferrer"
                    >
                        @elondrive_
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Contact;