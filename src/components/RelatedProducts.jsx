import React from 'react';
import ProductCard from './ProductCard';
import { products } from '../data/products';
import './RelatedProducts.css';

const RelatedProducts = ({ currentProductId, category }) => {
    const relatedProducts = products
        .filter(product => product.category === category && product.id !== currentProductId)
        .slice(0, 4);

    if (relatedProducts.length === 0) return null;

    return (
        <div className="related-products-section">
            <h2>You Might Also Like</h2>
            <div className="related-products-grid">
                {relatedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
};

export default RelatedProducts;
