import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import AddReviewForm from '../components/AddReviewForm';
import RelatedProducts from '../components/RelatedProducts';
import './ProductDetails.css';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();

    const productData = products.find(p => p.id === parseInt(id));
    const [product, setProduct] = useState(null);

    useEffect(() => {
        if (productData) {
            setProduct({ ...productData });
            window.scrollTo(0, 0); // Scroll to top when product changes
        }
    }, [productData, id]);

    const handleAddReview = (newReview) => {
        setProduct(prev => ({
            ...prev,
            reviews: [...(prev.reviews || []), newReview]
        }));
    };

    if (!product) {
        return (
            <div className="container product-not-found">
                <h2>Product not found</h2>
                <button onClick={() => navigate('/shop')} className="back-btn">
                    Back to Shop
                </button>
            </div>
        );
    }

    return (
        <div className="product-details-page container">
            <button onClick={() => navigate(-1)} className="back-link">
                <ArrowLeft size={20} /> Back
            </button>

            <div className="product-details-container">
                <div className="product-details-image">
                    <img src={product.image} alt={product.name} />
                </div>

                <div className="product-details-info">
                    <span className="product-category">{product.category}</span>
                    <h1>{product.name}</h1>
                    <p className="product-price-large">₹{product.price.toFixed(2)}</p>
                    <p className="product-description">{product.description}</p>

                    <button
                        className="add-to-cart-btn-large"
                        onClick={() => addToCart(product)}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>

            <div className="reviews-section">
                <h2>Customer Reviews</h2>

                <AddReviewForm onAddReview={handleAddReview} />

                {product.reviews && product.reviews.length > 0 ? (
                    <div className="reviews-list">
                        {product.reviews.map(review => (
                            <div key={review.id} className="review-card">
                                <div className="review-header">
                                    <span className="review-user">{review.user}</span>
                                    <span className="review-date">{review.date}</span>
                                </div>
                                <div className="review-rating">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className={i < review.rating ? "star filled" : "star"}>★</span>
                                    ))}
                                </div>
                                <p className="review-comment">{review.comment}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="no-reviews">No reviews yet. Be the first to review!</p>
                )}
            </div>

            <RelatedProducts currentProductId={product.id} category={product.category} />
        </div>
    );
};

export default ProductDetails;
