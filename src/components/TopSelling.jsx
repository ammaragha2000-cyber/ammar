import { useNavigate } from 'react-router-dom'

function TopSelling() {
  const navigate = useNavigate()
  // Sample product data
  const products = [
    {
      id: 1,
      name: "T-Shirt",
      price: "$39.99",
      oldPrice: "$49.99",
      discount: 20,
      rating: 4.5,
      color: "bg-blue-100",
      image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475"
    },
    {
      id: 2,
      name: "Jeans",
      price: "$59.99",
      oldPrice: null,
      discount: null,
      rating: 4.0,
      color: "bg-indigo-100",
      image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
    },
    {
      id: 3,
      name: "Hoodie",
      price: "$79.99",
      oldPrice: "$99.99",
      discount: 20,
      rating: 5.0,
      color: "bg-gray-100",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea"
    },
    {
      id: 4,
      name: "Jacket",
      price: "$99.99",
      oldPrice: null,
      discount: null,
      rating: 4.5,
      color: "bg-slate-100",
      image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923"
    }
  ]

  // Star rating component with rating value
  const StarRating = ({ rating }) => {
    const fullStars = Math.floor(rating)
    
    return (
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-1">
          {[...Array(5)].map((_, index) => (
            <svg
              key={index}
              className={`w-4 h-4 ${
                index < fullStars ? 'text-yellow-400 fill-current' : 'text-gray-300 fill-current'
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <span className="text-sm text-gray-600">({rating}/5)</span>
      </div>
    )
  }

  // Product image component
  const ProductImage = ({ name, color, image, discount }) => {
    return (
      <div className={`relative w-full aspect-[3/4] ${color} rounded-lg overflow-hidden group`}>
        {discount && (
          <div className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            -{discount}%
          </div>
        )}
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              // Fallback to placeholder if image fails to load
              e.target.style.display = 'none'
              const fallback = e.target.nextElementSibling
              if (fallback) fallback.style.display = 'flex'
            }}
          />
        ) : null}
        <div 
          className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 group-hover:from-gray-200 group-hover:to-gray-300 transition-colors duration-300 ${image ? 'hidden' : ''}`}
        >
          <div className="text-center p-4">
            {/* Product icon placeholder */}
            <div className="w-24 h-32 mx-auto mb-3 bg-white rounded-lg shadow-sm flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <p className="text-gray-500 text-xs font-medium">{name}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="w-full bg-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-10 lg:mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            TOP SELLING
          </h2>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group cursor-pointer"
              onClick={() => navigate(`/product/${product.id}`)}
            >
              {/* Product Image */}
              <ProductImage
                name={product.name}
                color={product.color}
                image={product.image}
                discount={product.discount}
              />

              {/* Product Info */}
              <div className="mt-4 space-y-2">
                {/* Product Name */}
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-gray-700 transition-colors">
                  {product.name}
                </h3>

                {/* Rating with value */}
                <StarRating rating={product.rating} />

                {/* Price */}
                <div className="flex items-center space-x-2">
                  <p className="text-xl font-bold text-gray-900">
                    {product.price}
                  </p>
                  {product.oldPrice && (
                    <>
                      <p className="text-base text-gray-400 line-through">
                        {product.oldPrice}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-10 lg:mt-12">
          <button
            onClick={() => navigate('/category/Top Selling')}
            className="bg-white text-black px-8 py-3 rounded-full font-semibold text-base hover:bg-gray-800 hover:text-white transition-colors duration-200 border border-gray-300"
          >
            View All
          </button>
        </div>
      </div>
    </section>
  )
}

export default TopSelling

