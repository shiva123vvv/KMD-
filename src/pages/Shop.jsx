import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import './Shop.css';

const Shop = () => {
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('search') || '';
    const [filteredProducts, setFilteredProducts] = useState(products);

    useEffect(() => {
        if (searchQuery) {
            const lowerQuery = searchQuery.toLowerCase();
            const filtered = products.filter(product =>
                product.name.toLowerCase().includes(lowerQuery) ||
                product.description.toLowerCase().includes(lowerQuery) ||
                product.category.toLowerCase().includes(lowerQuery)
            );
            setFilteredProducts(filtered);
        } else {
            setFilteredProducts(products);
        }
    }, [searchQuery]);

    return (
        <div className="shop-page container">
            <div className="shop-header">
                <h1>{searchQuery ? `Search Results for "${searchQuery}"` : 'Shop All Products'}</h1>
                <p>{searchQuery ? `Found ${filteredProducts.length} items` : 'Browse our collection of premium items.'}</p>
            </div>

            {filteredProducts.length > 0 ? (
                <div className="products-grid">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div className="no-results">
                    <h3>No products found</h3>
                    <p>Try adjusting your search terms or browse all products.</p>
                </div>
            )}
        </div>
    );
};

export default Shop;
