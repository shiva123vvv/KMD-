import React from 'react';
import './AwardPage.css';

const AwardPage = () => {
    const awards = [
        {
            id: 1,
            title: "Best E-Commerce Design 2024",
            organization: "Web Design Awards",
            description: "Recognized for outstanding user interface and experience design.",
            year: "2024",
            icon: "🏆"
        },
        {
            id: 2,
            title: "Customer Choice Award",
            organization: "Consumer Reviews Global",
            description: "Voted #1 by customers for service quality and reliability.",
            year: "2023",
            icon: "⭐"
        },
        {
            id: 3,
            title: "Innovation in Retail",
            organization: "Retail Tech Summit",
            description: "Awarded for implementing cutting-edge shopping features.",
            year: "2023",
            icon: "💡"
        }
    ];

    return (
        <div className="award-page container">
            <div className="award-header">
                <h1>Our Awards & Recognition</h1>
                <p>We are proud to be recognized for our commitment to excellence.</p>
            </div>

            <div className="awards-grid">
                {awards.map(award => (
                    <div key={award.id} className="award-card">
                        <div className="award-icon">{award.icon}</div>
                        <div className="award-year">{award.year}</div>
                        <h3>{award.title}</h3>
                        <h4>{award.organization}</h4>
                        <p>{award.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AwardPage;
