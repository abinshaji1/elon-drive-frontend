import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaCheckCircle, FaTimesCircle } from "react-icons/fa";
import "./Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [status, setStatus] = useState(null); // { type: 'success'|'error', text: string }
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    // Redirect if already logged in
    useEffect(() => {
        const auth = localStorage.getItem("elon_drive_admin_auth");
        if (auth === "true") {
            navigate("/add-car");
        }
    }, [navigate]);

    const handleLogin = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus(null);

        // Simulate a minor API delay for premium feel
        setTimeout(() => {
            if (email === "admin@elondrive.com" && password === "elondrive2026") {
                localStorage.setItem("elon_drive_admin_auth", "true");
                setStatus({ type: "success", text: "Login successful! Redirecting..." });
                
                // Dispatch event so Navbar knows we logged in
                window.dispatchEvent(new Event("admin-auth-change"));

                setTimeout(() => {
                    navigate("/add-car");
                }, 1000);
            } else {
                setStatus({ type: "error", text: "Invalid email or password credentials." });
                setIsSubmitting(false);
            }
        }, 800);
    };

    return (
        <div className="page-container">
            <div className="login-container">
                <div className="login-header">
                    <h2>Admin Portal</h2>
                    <p>Log in to manage the Elon Drive inventory.</p>
                </div>

                {status && (
                    <div className={`status-banner ${status.type}`}>
                        {status.type === "success" ? (
                            <FaCheckCircle className="status-icon" />
                        ) : (
                            <FaTimesCircle className="status-icon" />
                        )}
                        <span>{status.text}</span>
                    </div>
                )}

                <form onSubmit={handleLogin} className="login-form">
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <div className="input-with-icon">
                            <FaEnvelope className="input-field-icon" />
                            <input
                                type="email"
                                placeholder=" "
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="form-input"
                                disabled={isSubmitting}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <div className="input-with-icon">
                            <input
                                type="text"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="form-input"
                                disabled={isSubmitting}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Authenticating..." : "Log In"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
