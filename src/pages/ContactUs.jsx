import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './ContactUs.css';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="contact-page container">
            <div className="contact-header">
                <h1>Contact Us</h1>
                <p>Have questions? We'd love to hear from you.</p>
            </div>

            <div className="contact-container">
                <div className="contact-info">
                    <h2>Get in Touch</h2>
                    <p className="contact-desc">
                        Fill out the form or contact us directly using the information below.
                    </p>

                    <div className="info-item">
                        <div className="icon-box">
                            <Mail size={24} />
                        </div>
                        <div>
                            <h3>Email</h3>
                            <p>support@shopwave.com</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="icon-box">
                            <Phone size={24} />
                        </div>
                        <div>
                            <h3>Phone</h3>
                            <p>+91 123 456 7890</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="icon-box">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h3>Office</h3>
                            <p>123 Tech Park, Bangalore, India</p>
                        </div>
                    </div>
                </div>

                <div className="contact-form-container">
                    <form onSubmit={handleSubmit} className="contact-form">
                        <div className="form-group">
                            <label>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Your Name"
                            />
                        </div>

                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="your@email.com"
                            />
                        </div>

                        <div className="form-group">
                            <label>Subject</label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                placeholder="How can we help?"
                            />
                        </div>

                        <div className="form-group">
                            <label>Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                placeholder="Your message..."
                                rows={5}
                            />
                        </div>

                        <button type="submit" className="submit-btn">
                            Send Message <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
