import React, { useState, useEffect } from 'react';
import './ProductListing.css';

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: 'all',
    rating: 'all'
  });
  const [sortBy, setSortBy] = useState('name');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  // Sample product data
  const sampleProducts = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      category: "Electronics",
      price: 99.99,
      rating: 4.5,
      image: "🎧",
      description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
      inStock: true,
      reviews: 128
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      category: "Electronics",
      price: 199.99,
      rating: 4.3,
      image: "⌚",
      description: "Advanced fitness tracking with heart rate monitor and GPS capabilities.",
      inStock: true,
      reviews: 89
    },
    {
      id: 3,
      name: "Organic Cotton T-Shirt",
      category: "Clothing",
      price: 29.99,
      rating: 4.7,
      image: "👕",
      description: "Comfortable and sustainable organic cotton t-shirt in various colors.",
      inStock: true,
      reviews: 256
    },
    {
      id: 4,
      name: "Stainless Steel Water Bottle",
      category: "Home",
      price: 24.99,
      rating: 4.4,
      image: "🍶",
      description: "Insulated stainless steel water bottle that keeps drinks cold for 24 hours.",
      inStock: false,
      reviews: 67
    },
    {
      id: 5,
      name: "Wireless Phone Charger",
      category: "Electronics",
      price: 49.99,
      rating: 4.2,
      image: "🔋",
      description: "Fast wireless charging pad compatible with all Qi-enabled devices.",
      inStock: true,
      reviews: 143
    },
    {
      id: 6,
      name: "Leather Wallet",
      category: "Accessories",
      price: 79.99,
      rating: 4.6,
      image: "👛",
      description: "Genuine leather wallet with RFID blocking technology and multiple card slots.",
      inStock: true,
      reviews: 92
    },
    {
      id: 7,
      name: "Ceramic Coffee Mug",
      category: "Home",
      price: 19.99,
      rating: 4.8,
      image: "☕",
      description: "Handcrafted ceramic mug perfect for your morning coffee or tea.",
      inStock: true,
      reviews: 178
    },
    {
      id: 8,
      name: "Running Shoes",
      category: "Clothing",
      price: 129.99,
      rating: 4.4,
      image: "👟",
      description: "Lightweight running shoes with advanced cushioning and breathable mesh.",
      inStock: true,
      reviews: 201
    },
    {
      id: 9,
      name: "Bluetooth Speaker",
      category: "Electronics",
      price: 89.99,
      rating: 4.1,
      image: "🔊",
      description: "Portable Bluetooth speaker with 360-degree sound and waterproof design.",
      inStock: false,
      reviews: 76
    },
    {
      id: 10,
      name: "Yoga Mat",
      category: "Sports",
      price: 39.99,
      rating: 4.5,
      image: "🧘",
      description: "Non-slip yoga mat made from eco-friendly materials with carrying strap.",
      inStock: true,
      reviews: 134
    },
    {
      id: 11,
      name: "Laptop Stand",
      category: "Electronics",
      price: 59.99,
      rating: 4.3,
      image: "💻",
      description: "Adjustable aluminum laptop stand for improved ergonomics and cooling.",
      inStock: true,
      reviews: 87
    },
    {
      id: 12,
      name: "Denim Jeans",
      category: "Clothing",
      price: 69.99,
      rating: 4.2,
      image: "👖",
      description: "Classic fit denim jeans made from sustainable cotton with stretch comfort.",
      inStock: true,
      reviews: 165
    }
  ];

  useEffect(() => {
    setProducts(sampleProducts);
    setFilteredProducts(sampleProducts);
  }, []);

  useEffect(() => {
    let filtered = [...products];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    // Apply price range filter
    if (filters.priceRange !== 'all') {
      switch (filters.priceRange) {
        case 'under-50':
          filtered = filtered.filter(product => product.price < 50);
          break;
        case '50-100':
          filtered = filtered.filter(product => product.price >= 50 && product.price <= 100);
          break;
        case '100-200':
          filtered = filtered.filter(product => product.price > 100 && product.price <= 200);
          break;
        case 'over-200':
          filtered = filtered.filter(product => product.price > 200);
          break;
        default:
          break;
      }
    }

    // Apply rating filter
    if (filters.rating !== 'all') {
      const minRating = parseFloat(filters.rating);
      filtered = filtered.filter(product => product.rating >= minRating);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'reviews':
          return b.reviews - a.reviews;
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  }, [products, filters, sortBy, searchTerm]);

  const categories = ['all', ...new Set(products.map(product => product.category))];

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: 'all',
      priceRange: 'all',
      rating: 'all'
    });
    setSearchTerm('');
    setSortBy('name');
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">★</span>);
    }

    return stars;
  };

  return (
    <div className="product-listing">
      <div className="container">
        <div className="page-header">
          <h1>Product Catalog</h1>
          <p>Discover amazing products with advanced filtering and sorting</p>
        </div>

        <div className="filters-section">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <div className="filters-row">
            <div className="filter-group">
              <label>Category:</label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="filter-select"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>Price Range:</label>
              <select
                value={filters.priceRange}
                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                className="filter-select"
              >
                <option value="all">All Prices</option>
                <option value="under-50">Under $50</option>
                <option value="50-100">$50 - $100</option>
                <option value="100-200">$100 - $200</option>
                <option value="over-200">Over $200</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Minimum Rating:</label>
              <select
                value={filters.rating}
                onChange={(e) => handleFilterChange('rating', e.target.value)}
                className="filter-select"
              >
                <option value="all">All Ratings</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.0">4.0+ Stars</option>
                <option value="3.5">3.5+ Stars</option>
                <option value="3.0">3.0+ Stars</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Sort By:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="name">Name (A-Z)</option>
                <option value="price-low">Price (Low to High)</option>
                <option value="price-high">Price (High to Low)</option>
                <option value="rating">Rating (High to Low)</option>
                <option value="reviews">Most Reviews</option>
              </select>
            </div>

            <div className="view-controls">
              <button
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                ⊞ Grid
              </button>
              <button
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                ☰ List
              </button>
            </div>

            <button onClick={clearFilters} className="btn btn-secondary clear-filters">
              Clear Filters
            </button>
          </div>
        </div>

        <div className="results-info">
          <p>
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        <div className={`products-container ${viewMode}`}>
          {filteredProducts.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🔍</div>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search terms</p>
              <button onClick={clearFilters} className="btn btn-primary">
                Clear All Filters
              </button>
            </div>
          ) : (
            filteredProducts.map(product => (
              <div key={product.id} className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}>
                <div className="product-image">
                  <span className="product-emoji">{product.image}</span>
                  {!product.inStock && (
                    <div className="out-of-stock-badge">Out of Stock</div>
                  )}
                </div>

                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-category">{product.category}</p>
                  <p className="product-description">{product.description}</p>

                  <div className="product-rating">
                    <div className="stars">
                      {renderStars(product.rating)}
                    </div>
                    <span className="rating-text">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>

                  <div className="product-price">
                    <span className="price">${product.price.toFixed(2)}</span>
                  </div>

                  <div className="product-actions">
                    <button
                      className="btn btn-primary"
                      disabled={!product.inStock}
                    >
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                    <button className="btn btn-secondary">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListing;
