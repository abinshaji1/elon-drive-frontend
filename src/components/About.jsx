import React from "react";
import founder from "../images/founder.jpeg";
import showroom from "../images/showroom.jpeg";
import delivery from "../images/delivery.jpeg";

function About() {
    return (
        <div className="page-container">
            <div className="page-header">
                <h1>About Elon Drive</h1>
            </div>

            {/* Founder Section */}
            <section className="founder-section">
                <div className="founder-content">
                    <div className="founder-image-container">
                        <img
                            src={founder}
                            alt="Eldho Shaji"
                            className="founder-image"
                        />
                    </div>

                    <div className="founder-text">
                        <h2>Meet The Founder</h2>
                        <h3>Eldho Shaji</h3>
                        <span>Founder & Managing Director</span>
                        <p>
                            "At Elon Drive, our mission is to provide customers
                            with quality pre-owned vehicles, transparent pricing,
                            and a hassle-free buying experience. We believe that
                            every customer deserves confidence and peace of mind
                            when purchasing a vehicle."
                        </p>
                    </div>
                </div>
            </section>

            {/* About Company */}
            <section className="content-card">
                <h2>Who We Are</h2>
                <p>
                    Elon Drive is a trusted used car showroom offering a wide
                    selection of quality pre-owned vehicles at competitive
                    prices.
                </p>
                <p>
                    Conveniently located in Piravom, Ernakulam near
                    Mammalassery Jacobite Church, we are committed to providing
                    a transparent, customer-focused, and hassle-free car buying
                    experience.
                </p>
                <p>
                    Every vehicle is carefully selected to ensure quality,
                    reliability, and value for money. Whether you're searching
                    for an affordable hatchback, a family SUV, or a premium
                    sedan, Elon Drive helps you find the right vehicle with
                    confidence.
                </p>
                <p>
                    We also provide customer support, vehicle assistance,
                    and delivery options to make ownership simple and
                    convenient.
                </p>
                <p>
                    <strong>Opening Soon</strong> – We look forward to serving
                    customers across Piravom, Ernakulam, and nearby regions.
                </p>
            </section>

            {/* Showroom Section */}
            <section className="showroom-section">
                <div className="showroom-content">
                    <div className="showroom-text">
                        <h2>Visit Our Showroom</h2>
                        <p>
                            Located in Piravom, Ernakulam near Mammalassery
                            Jacobite Church, Elon Drive offers a welcoming
                            environment where customers can explore quality
                            vehicles and receive personalized assistance.
                        </p>
                    </div>
                    <div className="showroom-image-container">
                        <img
                            src={showroom}
                            alt="Elon Drive Showroom"
                            className="showroom-image"
                        />
                    </div>
                </div>
            </section>

            {/* Customer Delivery Section */}
            <section className="delivery-section">
                <div className="delivery-content">
                    <div className="delivery-image-container">
                        <img
                            src={delivery}
                            alt="Customer Delivery"
                            className="delivery-image"
                        />
                    </div>
                    <div className="delivery-text">
                        <h2>Building Customer Trust</h2>
                        <p>
                            Every vehicle delivery represents our commitment
                            to customer satisfaction, transparency, and
                            long-term relationships.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default About;