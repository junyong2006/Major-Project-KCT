
import { useState } from "react";

function Contact() {
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        setSubmitted(true);
    }

    return (
        <main className="contact-page">
            <section className="contact-heading">
                <h1>Contact Us</h1>
                <p>
                    For product enquiries, wholesale opportunities and
                    general questions.
                </p>
            </section>

            <section className="contact-layout">

                <div className="contact-information">

                    <h2>Get in Touch</h2>

                    <h3>Company contact information</h3>

                    <div className="contact-details">
                        <p>Phone: [To be confirmed]</p>
                        <p>Email: [To be confirmed]</p>
                        <p>Address: [To be confirmed]</p>
                        <p>Business Hours: [To be confirmed]</p>
                    </div>

                    <div className="contact-map">
                        <span>MAP / ADDRESS</span>
                    </div>

                </div>

                <div className="contact-form-container">

                    <h2>Send an Enquiry</h2>

                    <form onSubmit={handleSubmit}>

                        <div className="contact-form-row">

                            <div className="form-group">
                                <label htmlFor="name">
                                    Full Name *
                                </label>

                                <input
                                    type="text"
                                    id="name"
                                    placeholder="Your name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">
                                    Email Address *
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>

                        </div>


                        <div className="form-group">
                            <label htmlFor="enquiry-type">
                                Enquiry Type *
                            </label>

                            <select
                                id="enquiry-type"
                                required
                                defaultValue=""
                            >
                                <option value="" disabled>
                                    Select enquiry type
                                </option>

                                <option value="general">
                                    General
                                </option>

                                <option value="product">
                                    Product Enquiry
                                </option>

                                <option value="wholesale">
                                    Wholesale
                                </option>

                            </select>
                        </div>


                        <div className="form-group">
                            <label htmlFor="subject">
                                Subject *
                            </label>

                            <input
                                type="text"
                                id="subject"
                                placeholder="Subject of enquiry"
                                required
                            />
                        </div>


                        <div className="form-group">
                            <label htmlFor="message">
                                Your Message *
                            </label>

                            <textarea
                                id="message"
                                placeholder="Write your enquiry here..."
                                required
                            />
                        </div>


                        <div className="contact-submit">
                            <button type="submit">
                                Send Enquiry
                            </button>
                        </div>

                        {submitted && (
                            <p className="form-notice">
                                Form ready for backend integration.
                                Your enquiry has not been sent.
                            </p>
                        )}

                    </form>

                </div>

            </section>

            <p className="contact-note">
                Enquiry form submission, validation and success message
                to be implemented in frontend/backend.
            </p>

        </main>
    );
}

export default Contact;
