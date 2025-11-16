import { useNavigate } from 'react-router-dom'

function BrowseByDressStyle() {
  const navigate = useNavigate()
  // Category data
  const categories = [
    {
      id: 1,
      name: "Casual",
      image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop"
    },
    {
      id: 2,
      name: "Formal",
      image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=600&h=600&fit=crop"
    },
    {
      id: 3,
      name: "Party",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=600&fit=crop"
    },
    {
      id: 4,
      name: "Gym",
      image:" https://images.unsplash.com/photo-1517963628607-235ccdd5476c?w=600&h=600&fit=crop"
    },
  ]

  // Category Card Component
  const CategoryCard = ({ name, image }) => {
    return (
      <div 
        onClick={() => navigate(`/category/${name}`)}
        className="relative group cursor-pointer overflow-hidden rounded-xl bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
      >
        {/* Background Image */}
        <div className="relative w-full h-48 sm:h-56 lg:h-64">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            onError={(e) => {
              // Fallback to placeholder if image fails to load
              e.target.style.display = 'none'
              const fallback = e.target.nextElementSibling
              if (fallback) fallback.style.display = 'flex'
            }}
          />
          {/* Placeholder fallback */}
          <div className="hidden w-full h-full items-center justify-center bg-gradient-to-br from-gray-200 to-gray-300">
            <div className="text-center">
              <svg
                className="w-16 h-16 mx-auto text-gray-400 mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <p className="text-gray-500 text-sm">{name}</p>
            </div>
          </div>
          
          {/* Overlay gradient for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          
          {/* Category Name */}
          <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6">
            <h3 className="text-xl lg:text-2xl font-bold text-white">
              {name}
            </h3>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="w-full bg-white py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Blue Frame Container with Title */}
        <div className="bg-[#f5f5f5] rounded-2xl p-6 lg:p-8">
          {/* Section Title */}
          <div className="text-center mb-10 lg:mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
              BROWSE BY DRESS STYLE
            </h2>
          </div>

          {/* Rounded White Container with Shadow */}
          <div className="bg-white rounded-xl shadow-md p-6 lg:p-8">
            {/* 2x2 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  name={category.name}
                  image={category.image}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BrowseByDressStyle

