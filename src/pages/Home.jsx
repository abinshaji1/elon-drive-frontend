import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllCars } from "../services/api";
import { FaInstagram, FaAward, FaHistory, FaTags, FaFileSignature } from "react-icons/fa";
import banner from "../images/banner.jpeg";

function Home() {
    const [cars, setCars] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const data = await getAllCars();
                if (Array.isArray(data)) {
                    setCars(data);
                }
            } catch (error) {
                console.error("Error fetching cars:", error);
            }
        };
        fetchCars();
    }, []);

    const API_URL = import.meta.env.VITE_API_URL?.replace('/cars', '') || "http://localhost:3000";

    const scrollToInventory = () => {
        const element = document.getElementById("inventory");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            {/* Hero Section */}
            <section
                className="hero-section"
                style={{
                    backgroundImage: `url(${banner})`
                }}
            >
                <div className="hero-overlay">
                    <h1>Drive Your Dream Car Today</h1>
                    <p>
                        Premium Pre-Owned Cars. Trusted Quality. Best Deals. 
                        Find vehicles handpicked for performance, luxury, and durability.
                    </p>
                    <div className="hero-buttons">
                        <button className="primary-btn" onClick={scrollToInventory}>
                            Browse Cars
                        </button>
                        <button className="secondary-btn" onClick={() => navigate("/contact")}>
                            Contact Us
                        </button>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="stat-card">
                    <h3>500+</h3>
                    <p>Cars Sold</p>
                </div>
                <div className="stat-card">
                    <h3>100%</h3>
                    <p>Verified Vehicles</p>
                </div>
                <div className="stat-card">
                    <h3>4.9★</h3>
                    <p>Customer Rating</p>
                </div>
                <div className="stat-card">
                    <h3>5+</h3>
                    <p>Years Experience</p>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="why-us-section">
                <h2>Why Choose Elon Drive?</h2>
                <div className="why-grid">
                    <div className="why-card">
                        <div className="why-icon">
                            <FaAward />
                        </div>
                        <h3>Certified Vehicles</h3>
                        <p>Every vehicle is thoroughly inspected by experts.</p>
                    </div>
                    <div className="why-card">
                        <div className="why-icon">
                            <FaHistory />
                        </div>
                        <h3>Verified History</h3>
                        <p>Transparent ownership and service records.</p>
                    </div>
                    <div className="why-card">
                        <div className="why-icon">
                            <FaTags />
                        </div>
                        <h3>Best Prices</h3>
                        <p>Competitive pricing with no hidden charges.</p>
                    </div>
                    <div className="why-card">
                        <div className="why-icon">
                            <FaFileSignature />
                        </div>
                        <h3>Easy Documentation</h3>
                        <p>Hassle-free registry and transfer process.</p>
                    </div>
                </div>
            </section>

            {/* Popular Brands Section */}
            <section className="brands-section">
                <h2>Popular Brands</h2>
                <div className="brands-grid">
                    <div className="brand-card">Toyota</div>
                    <div className="brand-card">Honda</div>
                    <div className="brand-card">Hyundai</div>
                    <div className="brand-card">Volkswagen</div>
                    <div className="brand-card">KIA</div>
                    <div className="brand-card">Mahindra</div>
                    <div className="brand-card">Skoda</div>
                    <div className="brand-card">Maruthi Suzuki</div>
                </div>
            </section>

            {/* Inventory Section */}
            <section id="inventory" className="home-container">
                <div className="section-heading">
                    <span>Our Inventory</span>
                    <h2>Featured Vehicles</h2>
                    <p>
                        Explore our curated collection of premium pre-owned cars, 
                        fully verified and ready to hit the road.
                    </p>
                </div>
                <div className="car-grid">
                    {cars.map((car) => (
                        <div key={car._id} className="car-card">
                            <div className="car-image-container">
                                {car.images && car.images.length > 0 ? (
                                    <img src={`${API_URL}/uploads/${car.images[0]}`} alt={car.name} className="car-image" />
                                ) : (
                                    <div className="no-image">No Image Available</div>
                                )}
                            </div>
                            <div className="car-content">
                                <h3 className="car-name">{car.name}</h3>
                                <div className="car-meta">
                                    <span className="car-year">{car.year}</span>
                                    <span className="car-price">₹{car.price?.toLocaleString()}</span>
                                </div>
                                <button className="view-btn" onClick={() => navigate("/contact")}>
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
                {cars.length === 0 && (
                    <div className="no-cars-message">
                        <p>No vehicles have been added to our inventory yet.</p>
                    </div>
                )}
            </section>

            {/* Footer Section */}
            <footer className="footer">
                <div className="footer-logo">
                    ELON <span>DRIVE</span>
                </div>
                <p>Premium Pre-Owned Cars You Can Trust</p>
                <a
                    href="https://www.instagram.com/elondrive_/"
                    target="_blank"
                    rel="noreferrer"
                    className="instagram-link"
                >
                    <FaInstagram /> Follow us on Instagram
                </a>
                <p className="copyright">
                    © 2026 Elon Drive. All Rights Reserved.
                </p>
            </footer>
        </>
    );
}

export default Home;