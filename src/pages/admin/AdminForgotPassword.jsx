import { useState } from "react";
import { Link } from "react-router-dom";
import "../../admin.css";

function AdminForgotPassword() {
    const [email, setEmail] = useState("");

    const [message, setMessage] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        setMessage(
            "Password recovery is not connected to the backend yet."
        );
    }

    return (
        <main className="admin-login-page admin-forgot-page">
            <section className="admin-login-intro">

                <div className="admin-brand">
                    <h1>KCT</h1>
                    <span>INTERNAL PRODUCT PORTAL</span>
                </div>

                <div className="admin-intro-content">

                    <h2>Secure account access</h2>

                    <p>
                        Staff account recovery and password resets are
                        restricted to authorised users.
                    </p>

                </div>

            </section>

            <section className="admin-login-section">

                <div className="admin-login-container">

                    <h2>Forgot your password?</h2>

                    <p className="admin-login-description">
                        Enter your work email to request a reset link.
                    </p>

                    <form
                        className="admin-login-form"
                        onSubmit={handleSubmit}
                    >
                        <div className="admin-form-group">

                            <label htmlFor="reset-email">
                                Work email
                            </label>

                            <input
                                id="reset-email"
                                name="email"
                                type="email"
                                placeholder="staff@company.com"
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                autoComplete="email"
                                required
                            />

                        </div>

                        <button
                            type="submit"
                            className="admin-sign-in-button"
                        >
                            Send Reset Link
                        </button>

                        <p className="admin-reset-notice">
                            If an account exists, a reset message will be
                            sent to that email.
                        </p>

                        {message && (
                            <p className="admin-login-message" role="status">
                                {message}
                            </p>
                        )}

                    </form>
                    <Link
                        to="/admin/login"
                        className="admin-return-link"
                    >
                        Return to Staff Sign In
                    </Link>

                </div>

            </section>

        </main>
    );
}

export default AdminForgotPassword;