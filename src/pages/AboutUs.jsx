import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
    return (
        <div className="about-page container">
            <section className="about-hero">
                <h1>About KiddoWorld</h1>
                <p>Redefining the online shopping experience since 2023.</p>
            </section>

            <section className="about-content">
                <div className="about-section">
                    <div className="about-text">
                        <h2>Our Story 🧸</h2>
                        <p>
                            KiddoWorld started with a simple dream: to bring smiles to children's faces everywhere.
                            We know that play is serious business, and we wanted to create a place where parents can find safe, fun, and educational products.
                        </p>
                        <p>
                            From our humble beginnings as a small neighborhood toy shop, we've grown into a magical online destination for families.
                        </p>
                    </div>
                    <div className="about-image">
                        <img src="https://images.unsplash.com/photo-1515488042361-25f4682ee18c?w=800&q=80" alt="Kids Playing" />
                    </div>
                </div>

                <div className="about-section reverse">
                    <div className="about-text">
                        <h2>Our Mission 🚀</h2>
                        <p>
                            Our mission is to spark imagination and joy. We carefully select every item to ensure it's safe, durable, and super fun!
                        </p>
                        <ul className="mission-list">
                            <li>✓ Safety First</li>
                            <li>✓ Maximum Fun</li>
                            <li>✓ Learning Through Play</li>
                        </ul>
                    </div>
                    <div className="about-image">
                        <img src="https://images.unsplash.com/photo-1472162072942-cd5147eb3902?w=800&q=80" alt="Happy Child" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
