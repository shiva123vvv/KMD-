import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, Mic, Camera } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
    const { getCartCount } = useCart();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [isListening, setIsListening] = useState(false);
    const fileInputRef = useRef(null);
    const navigate = useNavigate();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleSearch = (e) => {
        if (e) e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
            setIsMenuOpen(false);
            setSearchQuery('');
        }
    };

    const handleVoiceSearch = () => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert("Voice search is not supported in this browser.");
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();

        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setSearchQuery(transcript);
            navigate(`/shop?search=${encodeURIComponent(transcript)}`);
            setIsMenuOpen(false);
        };

        recognition.start();
    };

    const handleImageSearchClick = () => {
        fileInputRef.current.click();
    };

    const handleImageFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Mock image search - in a real app this would upload to backend
            // For now, we'll just simulate finding "Headphones" or "Watch" based on random chance
            // or just generic search
            const mockTerms = ["Headphones", "Watch", "Backpack", "Keyboard"];
            const randomTerm = mockTerms[Math.floor(Math.random() * mockTerms.length)];

            alert(`Analyzing image... Found match for: ${randomTerm}`);
            setSearchQuery(randomTerm);
            navigate(`/shop?search=${encodeURIComponent(randomTerm)}`);
            setIsMenuOpen(false);
        }
    };

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="navbar-logo">
                    KiddoWorld
                </Link>

                <div className="search-container">
                    <form className="search-bar" onSubmit={handleSearch}>
                        <input
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="search-input"
                        />

                        <button
                            type="button"
                            className={`icon-button ${isListening ? 'listening' : ''}`}
                            onClick={handleVoiceSearch}
                            title="Voice Search"
                        >
                            <Mic size={20} />
                        </button>

                        <button
                            type="button"
                            className="icon-button"
                            onClick={handleImageSearchClick}
                            title="Image Search"
                        >
                            <Camera size={20} />
                        </button>

                        <button type="submit" className="search-button">
                            <Search size={20} />
                        </button>
                    </form>
                    <input
                        type="file"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        accept="image/*"
                        onChange={handleImageFileChange}
                    />
                </div>

                <div className="navbar-toggle" onClick={toggleMenu}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </div>

                <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
                    <li>
                        <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                    </li>
                    <li>
                        <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop</Link>
                    </li>
                    <li>
                        <Link to="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
                    </li>
                    <li>
                        <Link to="/awards" onClick={() => setIsMenuOpen(false)}>Awards</Link>
                    </li>
                    <li>
                        <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
                    </li>
                    <li>
                        <Link to="/cart" className="cart-link" onClick={() => setIsMenuOpen(false)}>
                            <div className="cart-icon-wrapper">
                                <ShoppingCart size={24} />
                                {getCartCount() > 0 && (
                                    <span className="cart-badge">{getCartCount()}</span>
                                )}
                            </div>
                            <span className="mobile-only">Cart</span>
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
