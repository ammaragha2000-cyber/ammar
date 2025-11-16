import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getProductById } from '../data/products'
import { useCart } from '../context/CartContext'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [selectedColor, setSelectedColor] = useState(null)
  const [selectedSize, setSelectedSize] = useState(null)
  const [quantity, setQuantity] = useState(1)

  // Get product data based on ID
  const product = getProductById(id)

  // Set default color and size when product loads
  useEffect(() => {
    if (product) {
      if (product.colors && product.colors.length > 0) {
        setSelectedColor(product.colors[0].value)
      }
      if (product.sizes && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0])
      }
    }
  }, [product])

  // If product not found, show error or redirect
  if (!product) {
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <button
              onClick={() => navigate('/')}
              className="bg-black text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
            >
              Go Back Home
            </button>
          </div>
        </main>
      </div>
    )
  }

  const [selectedImage, setSelectedImage] = useState(0)

  const StarRating = ({ rating }) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    return (
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, index) => (
            <svg
              key={index}
              className={`w-5 h-5 ${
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
        <span className="text-sm text-gray-600">({rating}/5)</span>
        <span className="text-sm text-gray-500">({product.reviewCount})</span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <main className="flex-grow">
        {/* Breadcrumbs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="text-sm text-gray-600">
            <button 
              onClick={() => navigate('/')}
              className="hover:text-gray-900"
            >
              Home
            </button>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Shop</span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Men</span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{product.name}</span>
          </nav>
        </div>

        {/* Product Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Side - Product Images */}
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Thumbnail Images */}
              <div className="flex lg:flex-col gap-4 order-2 lg:order-1">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 lg:w-24 lg:h-24 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index 
                        ? 'border-black' 
                        : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Main Image */}
              <div className="flex-1 order-1 lg:order-2">
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                  <img
                    src={product.images[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Side - Product Info */}
            <div className="space-y-6">
              {/* Product Title */}
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                  {product.fullName || product.name}
                </h1>
                <StarRating rating={product.rating} />
              </div>

              {/* Price */}
              <div className="flex items-center space-x-4 flex-wrap">
                <span className="text-3xl font-bold text-gray-900">
                  {product.price}
                </span>
                {product.oldPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">
                      {product.oldPrice}
                    </span>
                    {product.discount && (
                      <span className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded">
                        -{product.discount}%
                      </span>
                    )}
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>

              {/* Select Colors */}
              {product.colors && product.colors.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Select Colors
                  </h3>
                  <div className="flex space-x-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => setSelectedColor(color.value)}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${
                          selectedColor === color.value
                            ? 'border-black scale-110'
                            : 'border-gray-300 hover:border-gray-400'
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
              )}

              {/* Choose Size */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">
                    Choose Size
                  </h3>
                  <div className="flex space-x-3 flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-6 py-2 rounded-lg border-2 font-semibold transition-all ${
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
              )}

              {/* Quantity Selector */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">
                  Quantity
                </h3>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border-2 border-gray-300 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 hover:bg-gray-100 transition-colors"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M20 12H4"
                        />
                      </svg>
                    </button>
                    <span className="px-6 py-2 font-semibold">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 hover:bg-gray-100 transition-colors"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={() => {
                  if (!selectedSize || !selectedColor) {
                    alert('Please select a size and color')
                    return
                  }
                  addToCart(product, selectedSize, selectedColor, quantity)
                  alert('Product added to cart!')
                }}
                className="w-full bg-black text-white py-4 rounded-lg font-semibold text-lg hover:bg-gray-800 transition-colors duration-200"
              >
                Add to Cart
              </button>
            </div>
          </div>

          {/* Product Tabs */}
          <div className="mt-12 border-b border-gray-200">
            <div className="flex space-x-8">
              <button className="py-4 px-2 border-b-2 border-black font-semibold text-gray-900">
                Product Details
              </button>
              <button className="py-4 px-2 border-b-2 border-black font-semibold text-gray-900">
                Rating & Reviews
              </button>
              <button className="py-4 px-2 text-gray-600 hover:text-gray-900">
                FAQs
              </button>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="mt-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                All Reviews ({product.reviewCount})
              </h3>
              <div className="flex items-center space-x-4">
                <button className="p-2 hover:bg-gray-100 rounded-lg">
                  <svg
                    className="w-5 h-5 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                    />
                  </svg>
                </button>
                <select className="px-4 py-2 border border-gray-300 rounded-lg text-sm">
                  <option>Latest</option>
                  <option>Oldest</option>
                  <option>Highest Rating</option>
                  <option>Lowest Rating</option>
                </select>
                <button className="bg-black text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                  Write a Review
                </button>
              </div>
            </div>

            {/* Reviews Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  name: "Samantha D.",
                  review: "I absolutely love this t-shirt. The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt.",
                  date: "Posted on August 14, 2023"
                },
                {
                  name: "Alex M.",
                  review: "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UX/UI designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.",
                  date: "Posted on August 10, 2023"
                },
                {
                  name: "Ethan R.",
                  review: "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt.",
                  date: "Posted on August 8, 2023"
                },
                {
                  name: "Olivia P.",
                  review: "As a UX/UI enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out.",
                  date: "Posted on August 5, 2023"
                },
                {
                  name: "Liam K.",
                  review: "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion.",
                  date: "Posted on August 2, 2023"
                },
                {
                  name: "Ava H.",
                  review: "I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layers of the design make the shirt a conversation starter.",
                  date: "Posted on July 30, 2023"
                }
              ].map((review, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-lg p-6 space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <svg
                            key={i}
                            className="w-5 h-5 text-yellow-400 fill-current"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">
                          {review.name}
                        </p>
                      </div>
                      <svg
                        className="w-5 h-5 text-green-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                        />
                      </svg>
                    </button>
                  </div>
                  <p className="text-gray-700 leading-relaxed">
                    {review.review}
                  </p>
                  <p className="text-sm text-gray-500">{review.date}</p>
                </div>
              ))}
            </div>

            {/* Load More Reviews Button */}
            <div className="flex justify-center mt-8">
              <button className="px-8 py-3 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 transition-colors duration-200">
                Load More Reviews
              </button>
            </div>
          </div>

          {/* You Might Also Like Section */}
          <div className="mt-16 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-10">
              YOU MIGHT ALSO LIKE
            </h2>
            
            {/* Recommended Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  id: 5,
                  name: "Polo with Contrast Trims",
                  price: "$212",
                  oldPrice: "$242",
                  discount: 20,
                  rating: 4.0,
                  image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop"
                },
                {
                  id: 6,
                  name: "Gradient Graphic T-shirt",
                  price: "$145",
                  oldPrice: null,
                  discount: null,
                  rating: 3.5,
                  image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop"
                },
                {
                  id: 7,
                  name: "Polo with Tipping Details",
                  price: "$180",
                  oldPrice: null,
                  discount: null,
                  rating: 4.5,
                  image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=400&h=500&fit=crop"
                },
                {
                  id: 8,
                  name: "Black Striped T-shirt",
                  price: "$120",
                  oldPrice: "$150",
                  discount: 30,
                  rating: 5.0,
                  image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=400&h=500&fit=crop"
                }
              ].map((recommendedProduct) => {
                const fullStars = Math.floor(recommendedProduct.rating)
                const hasHalfStar = recommendedProduct.rating % 1 !== 0
                
                return (
                  <div
                    key={recommendedProduct.id}
                    onClick={() => navigate(`/product/${recommendedProduct.id}`)}
                    className="group cursor-pointer bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200"
                  >
                    {/* Product Image */}
                    <div className="relative w-full aspect-[3/4] bg-gray-100 overflow-hidden">
                      {recommendedProduct.discount && (
                        <div className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                          -{recommendedProduct.discount}%
                        </div>
                      )}
                      <img
                        src={recommendedProduct.image}
                        alt={recommendedProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.target.style.display = 'none'
                        }}
                      />
                    </div>

                    {/* Product Info */}
                    <div className="p-4 space-y-2">
                      {/* Product Name */}
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                        {recommendedProduct.name}
                      </h3>

                      {/* Rating */}
                      <div className="flex items-center space-x-2">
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
                        <span className="text-sm text-gray-600">
                          {recommendedProduct.rating}/5
                        </span>
                      </div>

                      {/* Price */}
                      <div className="flex items-center space-x-2">
                        <p className="text-xl font-bold text-gray-900">
                          {recommendedProduct.price}
                        </p>
                        {recommendedProduct.oldPrice && (
                          <p className="text-base text-gray-400 line-through">
                            {recommendedProduct.oldPrice}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default ProductDetail

