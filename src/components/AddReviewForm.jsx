import React, { useState } from 'react';
import { Star } from 'lucide-react';
import './AddReviewForm.css';

const AddReviewForm = ({ onAddReview }) => {
    const [name, setName] = useState('');
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [hoveredRating, setHoveredRating] = useState(0);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !comment) return;

        const newReview = {
            id: Date.now(),
            user: name,
            rating,
            comment,
            date: new Date().toISOString().split('T')[0]
        };

        onAddReview(newReview);
        setName('');
        setRating(5);
        setComment('');
    };

    return (
        <form className="add-review-form" onSubmit={handleSubmit}>
            <h3>Write a Review</h3>

            <div className="form-group">
                <label>Your Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    required
                />
            </div>

            <div className="form-group">
                <label>Rating</label>
                <div className="star-rating-input">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            className={`star-btn ${star <= (hoveredRating || rating) ? 'active' : ''}`}
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoveredRating(star)}
                            onMouseLeave={() => setHoveredRating(0)}
                        >
                            <Star size={24} fill={star <= (hoveredRating || rating) ? "#fbbf24" : "none"} />
                        </button>
                    ))}
                </div>
            </div>

            <div className="form-group">
                <label>Your Review</label>
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your thoughts about this product..."
                    required
                    rows={4}
                />
            </div>

            <button type="submit" className="submit-review-btn">
                Submit Review
            </button>
        </form>
    );
};

export default AddReviewForm;
