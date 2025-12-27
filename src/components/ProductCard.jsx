import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`} className="product-image-link">
                <img src={product.image} alt={product.name} className="product-image" />
            </Link>
            <div className="product-info">
                <Link to={`/product/${product.id}`} className="product-title">
                    <h3>{product.name}</h3>
                </Link>
                <p className="product-price">₹{product.price.toFixed(2)}</p>
                <button
                    className="add-to-cart-btn"
                    onClick={() => addToCart(product)}
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;
