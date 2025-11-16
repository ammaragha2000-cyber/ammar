import { useNavigate } from 'react-router-dom'

function Hero() {
  const navigate = useNavigate()
  
  return (
    <section className="w-full bg-[#f5f5f5]">
      {/* Main Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side */}
          <div className="space-y-8">
            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight">
                FIND CLOTHES<br />
                THAT MATCHES<br />
                YOUR STYLE
              </h1>
              <p className="text-base sm:text-lg text-gray-600 max-w-lg">
                Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
              </p>
            </div>

            {/* Shop Now Button */}
            <button
              onClick={() => navigate('/category/All')}
              className="bg-black text-white px-8 py-4 rounded-full font-semibold text-base hover:bg-gray-800 transition-colors duration-200"
            >
              Shop Now
            </button>

            {/* Statistics Section */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-8">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">200+</h3>
                <p className="text-sm sm:text-base text-gray-600 mt-1">International Brands</p>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">2,000+</h3>
                <p className="text-sm sm:text-base text-gray-600 mt-1">High-Quality Products</p>
              </div>
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">30,000+</h3>
                <p className="text-sm sm:text-base text-gray-600 mt-1">Happy Customers</p>
              </div>
            </div>
          </div>

          {/* Right Side - Blended Image with Decorative Stars */}
          <div className="relative flex justify-center lg:justify-end items-end">
            {/* Decorative Star 1 - Top Left */}
            <div className="absolute top-0 left-0 lg:left-8 -translate-y-4 lg:translate-y-0 z-20">
              <svg
                className="w-8 h-8 sm:w-12 sm:h-12 text-black"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>

            {/* Main Image Container with Blended Edges */}
            <div className="relative w-full max-w-md lg:max-w-2xl xl:max-w-3xl">
              {/* Blended Image Wrapper - Creates fade effect */}
              <div className="relative w-full h-[500px] lg:h-[600px] xl:h-[700px] overflow-hidden">
                {/* Image with gradient mask for left-side blending */}
                <div 
                  className="absolute inset-0"
                  style={{
                    maskImage: 'linear-gradient(to left, transparent 0%, rgba(0,0,0,0.2) 10%, rgba(0,0,0,0.8) 25%, black 40%, black 100%)',
                    WebkitMaskImage: 'linear-gradient(to left, transparent 0%, rgba(0,0,0,0.2) 10%, rgba(0,0,0,0.8) 25%, black 40%, black 100%)',
                  }}
                >
                  {/* Placeholder Image - Replace with your actual image */}
                  <img
                    src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=1000&fit=crop"
                    alt="People wearing jackets"
                    className="w-full h-full object-contain object-right-bottom"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      const fallback = e.target.nextElementSibling
                      if (fallback) fallback.style.display = 'flex'
                    }}
                  />
                  {/* Fallback placeholder */}
                  <div className="hidden w-full h-full items-end justify-center bg-gradient-to-b from-gray-200 via-gray-250 to-gray-300">
                    <div className="flex items-end space-x-6 mb-8">
                      {/* Person 1 */}
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-gray-400 rounded-full mb-2"></div>
                        <div className="w-20 h-32 bg-gray-500 rounded-t-lg"></div>
                      </div>
                      {/* Person 2 */}
                      <div className="flex flex-col items-center">
                        <div className="w-16 h-16 bg-gray-400 rounded-full mb-2"></div>
                        <div className="w-20 h-32 bg-gray-500 rounded-t-lg"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* White gradient overlay for seamless blending with background */}
                <div 
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to left, rgba(255,255,255,1) 0%, rgba(255,255,255,0.95) 15%, rgba(255,255,255,0.7) 30%, rgba(255,255,255,0.3) 50%, transparent 70%, transparent 100%)'
                  }}
                ></div>
              </div>
            </div>

            {/* Decorative Star 2 - Bottom Right */}
            <div className="absolute bottom-0 right-0 lg:right-8 translate-y-4 lg:translate-y-0 z-20">
              <svg
                className="w-8 h-8 sm:w-12 sm:h-12 text-black"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Black Bar with Brand Logos */}
      <div className="w-full bg-black py-6 lg:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-6 lg:gap-12">
            {/* Versace */}
            <div className="text-white font-bold text-xl lg:text-2xl tracking-wider">
              VERSACE
            </div>
            
            {/* Zara */}
            <div className="text-white font-bold text-xl lg:text-2xl tracking-wider">
              ZARA
            </div>
            
            {/* Gucci */}
            <div className="text-white font-bold text-xl lg:text-2xl tracking-wider">
              GUCCI
            </div>
            
            {/* Prada */}
            <div className="text-white font-bold text-xl lg:text-2xl tracking-wider">
              PRADA
            </div>
            
            {/* Calvin Klein */}
            <div className="text-white font-bold text-lg lg:text-xl tracking-wider">
              CALVIN KLEIN
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

