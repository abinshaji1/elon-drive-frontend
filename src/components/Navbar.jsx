import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaBars, FaTimes, FaPlus, FaSignOutAlt } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(
        localStorage.getItem("elon_drive_admin_auth") === "true"
    );
    const navigate = useNavigate();

    useEffect(() => {
        const handleAuthChange = () => {
            setIsAuthenticated(localStorage.getItem("elon_drive_admin_auth") === "true");
        };

        window.addEventListener("admin-auth-change", handleAuthChange);
        window.addEventListener("storage", handleAuthChange);

        return () => {
            window.removeEventListener("admin-auth-change", handleAuthChange);
            window.removeEventListener("storage", handleAuthChange);
        };
    }, []);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    const handleCarsClick = (e) => {
        closeMenu();
        if (window.location.pathname === "/") {
            e.preventDefault();
            const element = document.getElementById("inventory");
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("elon_drive_admin_auth");
        window.dispatchEvent(new Event("admin-auth-change"));
        closeMenu();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo" onClick={closeMenu}>
                ELON <span>DRIVE</span>
            </Link>

            <div className="menu-icon" onClick={toggleMenu} aria-label="Toggle Navigation Menu">
                {isOpen ? <FaTimes /> : <FaBars />}
            </div>

            <ul className={`nav-links ${isOpen ? "active" : ""}`}>
                <li>
                    <NavLink to="/" end className={({ isActive }) => isActive ? "active-link" : ""} onClick={closeMenu}>
                        Home
                    </NavLink>
                </li>
                <li>
                    <a href="/#inventory" onClick={handleCarsClick}>
                        Cars
                    </a>
                </li>
                <li>
                    <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""} onClick={closeMenu}>
                        About
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contact" className={({ isActive }) => isActive ? "active-link" : ""} onClick={closeMenu}>
                        Contact
                    </NavLink>
                </li>

                {isAuthenticated && (
                    <>
                        <li>
                            <NavLink to="/add-car" className={({ isActive }) => isActive ? "active-link" : ""} onClick={closeMenu}>
                                Dashboard
                            </NavLink>
                        </li>
                        <li className="nav-btn-container">
                            <button className="nav-logout-btn" onClick={handleLogout}>
                                <FaSignOutAlt className="btn-icon" /> Logout
                            </button>
                        </li>
                    </>
                // ) : (
                //     <li>
                //         <NavLink to="/login" className={({ isActive }) => isActive ? "active-link" : ""} onClick={closeMenu}>
                //             Login
                //         </NavLink>
                //     </li>
                )}
            </ul>
        </nav>
    );
}

export default Navbar;