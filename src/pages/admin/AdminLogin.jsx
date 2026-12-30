import { useState } from "react";
import { Link } from "react-router-dom";
import "../../admin.css";

function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        setMessage("Backend authentication is not connected yet.");
    }

    return (
        <main className="admin-login-page">

            <section className="admin-login-intro">

                <div className="admin-brand">
                    <h1>KCT</h1>
                    <span>INTERNAL PRODUCT PORTAL</span>
                </div>

                <div className="admin-intro-content">

                    <h2>
                        Manage KCT's catalogue
                        <br />
                        in one secure workspace
                    </h2>

                    <p>
                        Update product descriptions, packaging details and
                        website visibility through an authorised staff account.
                    </p>

                    <div className="admin-intro-image">
                        PRODUCT IMAGE / DETAILS / PUBLISH
                    </div>

                </div>

            </section>

            <section className="admin-login-section">

                <div className="admin-login-container">

                    <h2>Staff Sign In</h2>

                    <p className="admin-login-description">
                        Enter your staff credentials to manage product information.
                    </p>

                    <form
                        className="admin-login-form"
                        onSubmit={handleSubmit}
                    >

                        <div className="admin-form-group">
                            <label htmlFor="admin-email">
                                Work email
                            </label>

                            <input
                                id="admin-email"
                                name="email"
                                type="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                autoComplete="username"
                                required
                            />
                        </div>

                        <div className="admin-form-group">
                            <label htmlFor="admin-password">
                                Password
                            </label>

                            <input
                                id="admin-password"
                                name="password"
                                type="password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                autoComplete="current-password"
                                required
                            />
                        </div>

                        {/* Navigate to the password recovery page */}
                        <div className="admin-forgot-password">
                            <Link to="/admin/forgot-password">
                                Forgot password?
                            </Link>
                        </div>

                        <button
                            type="submit"
                            className="admin-sign-in-button"
                        >
                            Sign In
                        </button>

                        {message && (
                            <p className="admin-login-message" role="status">
                                {message}
                            </p>
                        )}

                    </form>

                    <p className="admin-login-notice">
                        Only authorised KCT personnel can access this portal.
                    </p>

                </div>

            </section>

        </main>
    );
}

export default AdminLogin;