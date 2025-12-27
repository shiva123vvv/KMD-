import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Home.css';

const Home = () => {
    const featuredProducts = products.slice(0, 4);

    return (
        <div className="home-page">
            <section className="hero-section">
                <div className="container hero-container">
                    <div className="hero-content">
                        <h1>Welcome to KiddoWorld! 🎈</h1>
                        <p>Discover the most fun toys, coolest clothes, and amazing games for your little ones.</p>
                        <Link to="/shop" className="hero-btn">Start Exploring</Link>
                    </div>
                    <div className="hero-image">
                        <img src="https://images.unsplash.com/photo-1566576912902-1d6db6b8d5cb?w=800&q=80" alt="Happy Kids Playing" />
                    </div>
                </div>
            </section>

            <section className="featured-section container">
                <h2>Featured Products</h2>
                <div className="products-grid">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                <div className="view-all-container">
                    <Link to="/shop" className="view-all-btn">View All Products</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
