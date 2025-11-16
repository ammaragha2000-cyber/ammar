import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Category() {
  const { categoryName } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState('Most Popular')
  const itemsPerPage = 6 // Reduced from 9
  
  // Filter states
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [priceRange, setPriceRange] = useState([50, 300])
  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedSize, setSelectedSize] = useState(null)
  const [selectedDressStyle, setSelectedDressStyle] = useState(null)

  // Categories list
  const categories = ['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans']
  
  // Colors list
  const colors = [
    { name: 'Green', value: 'green', hex: '#10b981' },
    { name: 'Red', value: 'red', hex: '#ef4444' },
    { name: 'Yellow', value: 'yellow', hex: '#eab308' },
    { name: 'Orange', value: 'orange', hex: '#f97316' },
    { name: 'Light Blue', value: 'lightblue', hex: '#3b82f6' },
    { name: 'Blue', value: 'blue', hex: '#2563eb' },
    { name: 'Purple', value: 'purple', hex: '#9333ea' },
    { name: 'Pink', value: 'pink', hex: '#ec4899' },
    { name: 'White', value: 'white', hex: '#ffffff' },
    { name: 'Black', value: 'black', hex: '#000000' }
  ]
  
  // Sizes list
  const sizes = ['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '2X Large', '4X Large']
  
  // Dress styles list
  const dressStyles = ['Casual', 'Formal', 'Party', 'Gym']
  
  // Sample product data for the category page with filter attributes
  const allProducts = [
    {
      id: 5,
      name: "Gradient Graphic T-shirt",
      price: "$145",
      oldPrice: null,
      discount: null,
      rating: 3.5,
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop",
      category: "T-shirts",
      colors: ["white", "blue", "pink"],
      sizes: ["Small", "Medium", "Large", "X-Large"],
      dressStyle: "Casual"
    },
    {
      id: 6,
      name: "Polo with Tipping Details",
      price: "$180",
      oldPrice: null,
      discount: null,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=400&h=500&fit=crop",
      category: "Shirts",
      colors: ["purple", "blue", "red"],
      sizes: ["Small", "Medium", "Large", "X-Large"],
      dressStyle: "Formal"
    },
    {
      id: 7,
      name: "Black Striped T-shirt",
      price: "$120",
      oldPrice: "$160",
      discount: 20,
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=400&h=500&fit=crop",
      category: "T-shirts",
      colors: ["white", "black"],
      sizes: ["Small", "Medium", "Large", "X-Large"],
      dressStyle: "Casual"
    },
    {
      id: 8,
      name: "Skinny Fit Jeans",
      price: "$240",
      oldPrice: "$260",
      discount: 20,
      rating: 3.5,
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop",
      category: "Jeans",
      colors: ["blue", "black"],
      sizes: ["28", "30", "32", "34", "36"],
      dressStyle: "Casual"
    },
    {
      id: 9,
      name: "Checkered Shirt",
      price: "$180",
      oldPrice: null,
      discount: null,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
      category: "Shirts",
      colors: ["red", "blue"],
      sizes: ["Small", "Medium", "Large", "X-Large"],
      dressStyle: "Casual"
    },
    {
      id: 10,
      name: "Sleeve Striped T-shirt",
      price: "$130",
      oldPrice: "$160",
      discount: 20,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
      category: "T-shirts",
      colors: ["orange", "white"],
      sizes: ["Small", "Medium", "Large", "X-Large"],
      dressStyle: "Casual"
    },
    {
      id: 11,
      name: "Vertical Striped Shirt",
      price: "$212",
      oldPrice: "$232",
      discount: 20,
      rating: 5.0,
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop",
      category: "Shirts",
      colors: ["green", "blue"],
      sizes: ["Small", "Medium", "Large", "X-Large"],
      dressStyle: "Formal"
    },
    {
      id: 12,
      name: "Courage Graphic T-shirt",
      price: "$145",
      oldPrice: null,
      discount: null,
      rating: 4.0,
      image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=400&h=500&fit=crop",
      category: "T-shirts",
      colors: ["orange", "black"],
      sizes: ["Small", "Medium", "Large", "X-Large"],
      dressStyle: "Casual"
    },
    {
      id: 13,
      name: "Loose Fit Bermuda Shorts",
      price: "$80",
      oldPrice: null,
      discount: null,
      rating: 3.0,
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop",
      category: "Shorts",
      colors: ["blue", "black"],
      sizes: ["Small", "Medium", "Large", "X-Large"],
      dressStyle: "Casual"
    },
    {
      id: 14,
      name: "Classic Hoodie",
      price: "$95",
      oldPrice: null,
      discount: null,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop",
      category: "Hoodie",
      colors: ["gray", "black", "navy"],
      sizes: ["Small", "Medium", "Large", "X-Large"],
      dressStyle: "Casual"
    }
  ]

  // Filter products based on selected criteria
  const filterProducts = (products) => {
    return products.filter(product => {
      // Category filter
      if (selectedCategory) {
        const categoryMap = {
          'T-shirts': ['t-shirt', 'tshirt'],
          'Shorts': ['shorts', 'bermuda'],
          'Shirts': ['shirt', 'polo'],
          'Hoodie': ['hoodie'],
          'Jeans': ['jeans']
        }
        
        const productNameLower = product.name.toLowerCase()
        const categoryKeywords = categoryMap[selectedCategory] || [selectedCategory.toLowerCase()]
        const matchesCategory = categoryKeywords.some(keyword => productNameLower.includes(keyword))
        
        if (!matchesCategory && product.category !== selectedCategory) {
          return false
        }
      }

      // Price filter
      const productPrice = parseFloat(product.price.replace('$', ''))
      if (productPrice < priceRange[0] || productPrice > priceRange[1]) {
        return false
      }

      // Color filter
      if (selectedColor && product.colors && !product.colors.includes(selectedColor)) {
        return false
      }

      // Size filter
      if (selectedSize && product.sizes && !product.sizes.includes(selectedSize)) {
        return false
      }

      // Dress Style filter
      if (selectedDressStyle && product.dressStyle && product.dressStyle !== selectedDressStyle) {
        return false
      }

      return true
    })
  }

  // Apply filters and get filtered products
  const filteredProducts = filterProducts(allProducts)
  
  // Calculate pagination based on filtered products
  const totalFilteredProducts = filteredProducts.length
  const totalPages = Math.ceil(totalFilteredProducts / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const displayedProducts = filteredProducts.slice(startIndex, endIndex)

  const StarRating = ({ rating }) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    return (
      <div className="flex items-center space-x-1">
        {[...Array(5)].map((_, index) => (
          <svg
            key={index}
            className={`w-4 h-4 ${
              index < fullStars
                ? 'text-yellow-400 fill-current'
                : index === fullStars && hasHalfStar
                ? 'text-yellow-400 fill-current opacity-50'
                : 'text-gray-300 fill-current'
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    )
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const getPageNumbers = () => {
    const pages = []
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, '...', totalPages - 1, totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, 2, '...', totalPages - 2, totalPages - 1, totalPages)
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages)
      }
    }
    return pages
  }

  const handlePriceChange = (newPriceRange) => {
    setPriceRange(newPriceRange)
  }

  const handleApplyFilters = () => {
    // Reset to first page when filters are applied
    setCurrentPage(1)
    // Filters are automatically applied via the filterProducts function
    // Scroll to top to show filtered results
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Update displayed products count based on filters
  const filteredCount = filterProducts(allProducts).length

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Left Sidebar - Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-8">
              {/* Breadcrumbs - Outside the frame */}
              <nav className="text-sm text-gray-600 mb-6">
                <button
                  onClick={() => navigate('/')}
                  className="hover:text-gray-900 transition-colors"
                >
                  Home
                </button>
                <span className="mx-2 text-gray-400">/</span>
                <span className="text-gray-900">{categoryName || 'Casual'}</span>
              </nav>

              {/* Filters Frame */}
              <div className="border border-gray-300 rounded-lg p-6 bg-white shadow-sm">
                {/* Filters Header */}
                <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Filters</h2>
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className="w-full flex items-center justify-between text-left text-gray-700 hover:text-black py-2 px-1"
                    >
                      <span className="text-sm">{category}</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              {/* Separator */}
              <div className="border-t border-gray-200 mb-6"></div>

              {/* Price Filter */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Price</h3>
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </div>
                <div className="space-y-4">
                  {/* Price Range Display */}
                  <div className="flex justify-between mb-4">
                    <span className="text-sm font-medium text-gray-900">${priceRange[0]}</span>
                    <span className="text-sm font-medium text-gray-900">${priceRange[1]}</span>
                  </div>
                  {/* Price Range Slider */}
                  <div className="relative h-2 bg-gray-200 rounded-lg">
                    <div
                      className="absolute h-2 bg-black rounded-lg"
                      style={{
                        left: `${(priceRange[0] / 500) * 100}%`,
                        width: `${((priceRange[1] - priceRange[0]) / 500) * 100}%`
                      }}
                    ></div>
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={priceRange[0]}
                      onChange={(e) => {
                        const newMin = Math.min(parseInt(e.target.value), priceRange[1])
                        handlePriceChange([newMin, priceRange[1]])
                      }}
                      className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb"
                      style={{
                        zIndex: priceRange[0] > priceRange[1] - 10 ? 5 : 3
                      }}
                    />
                    <input
                      type="range"
                      min="0"
                      max="500"
                      value={priceRange[1]}
                      onChange={(e) => {
                        const newMax = Math.max(parseInt(e.target.value), priceRange[0])
                        handlePriceChange([priceRange[0], newMax])
                      }}
                      className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb"
                      style={{
                        zIndex: priceRange[1] < priceRange[0] + 10 ? 5 : 4
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Separator */}
              <div className="border-t border-gray-200 mb-6"></div>

              {/* Colors Filter */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Colors</h3>
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </div>
                <div className="grid grid-cols-5 gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setSelectedColor(color.value)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor === color.value
                          ? 'border-black scale-110'
                          : color.value === 'white'
                          ? 'border-gray-300'
                          : 'border-transparent hover:border-gray-400'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColor === color.value && (
                        <svg
                          className="w-5 h-5 mx-auto text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Separator */}
              <div className="border-t border-gray-200 mb-6"></div>

              {/* Size Filter */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Size</h3>
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-lg border-2 font-semibold text-sm transition-all ${
                        selectedSize === size
                          ? 'bg-black text-white border-black'
                          : 'bg-white text-gray-900 border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Separator */}
              <div className="border-t border-gray-200 mb-6"></div>

              {/* Dress Style Filter */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Dress Style</h3>
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 15l7-7 7 7"
                    />
                  </svg>
                </div>
                <div className="space-y-2">
                  {dressStyles.map((style) => (
                    <button
                      key={style}
                      onClick={() => setSelectedDressStyle(style)}
                      className="w-full flex items-center justify-between text-left text-gray-700 hover:text-black py-2 px-1"
                    >
                      <span className="text-sm">{style}</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              {/* Apply Filter Button */}
              <button
                onClick={handleApplyFilters}
                className="w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors duration-200"
              >
                Apply Filter
              </button>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4 mt-8">
              <h1 className="text-4xl font-bold text-gray-900">
                {categoryName || 'Casual'}
              </h1>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <p className="text-sm text-gray-600">
                  Showing {displayedProducts.length > 0 ? startIndex + 1 : 0}-{Math.min(endIndex, filteredCount)} of {filteredCount} Products
                </p>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black focus:border-black"
                >
                  <option>Most Popular</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest</option>
                  <option>Rating</option>
                </select>
              </div>
            </div>

            {/* Product Grid - 3 columns on desktop */}
            {displayedProducts.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg mb-4">No products found matching your filters.</p>
                <button
                  onClick={() => {
                    setSelectedCategory(null)
                    setSelectedColor(null)
                    setSelectedSize(null)
                    setSelectedDressStyle(null)
                    setPriceRange([50, 300])
                    setCurrentPage(1)
                  }}
                  className="text-black hover:text-gray-700 underline"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {displayedProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              className="group cursor-pointer"
            >
              {/* Product Image */}
              <div className="relative w-full aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden mb-3">
                {product.discount && (
                  <div className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                    -{product.discount}%
                  </div>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.style.display = 'none'
                  }}
                />
              </div>

              {/* Product Info */}
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                  {product.name}
                </h3>
                <StarRating rating={product.rating} />
                <div className="flex items-center space-x-2">
                  <p className="text-lg font-bold text-gray-900">
                    {product.price}
                  </p>
                  {product.oldPrice && (
                    <p className="text-sm text-gray-400 line-through">
                      {product.oldPrice}
                    </p>
                  )}
                </div>
              </div>
            </div>
            ))}
            </div>
            )}

            {/* Pagination */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-gray-200">
          {/* Previous Button */}
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              currentPage === 1
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            ← Previous
          </button>

          {/* Page Numbers */}
          <div className="flex items-center space-x-2">
            {getPageNumbers().map((page, index) => (
              <button
                key={index}
                onClick={() => typeof page === 'number' && handlePageChange(page)}
                disabled={page === '...'}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  page === currentPage
                    ? 'bg-black text-white'
                    : page === '...'
                    ? 'text-gray-400 cursor-default'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {page}
              </button>
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              currentPage === totalPages
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            Next →
          </button>
        </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Category

