// Product data for all products in the store
export const products = [
  {
    id: 1,
    name: "T-Shirt",
    fullName: "CLASSIC COTTON T-SHIRT",
    price: "$39.99",
    oldPrice: "$49.99",
    discount: 20,
    rating: 4.5,
    reviewCount: 234,
    description: "This classic cotton t-shirt is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style. The timeless design makes it a versatile addition to any wardrobe.",
    images: [
      "https://images.unsplash.com/photo-1523381294911-8d3cead13475",
      "https://images.unsplash.com/photo-1523381294911-8d3cead13475"
    ],
    colors: [
      { name: 'Navy Blue', value: 'navy', hex: '#1e3a8a' },
      { name: 'White', value: 'white', hex: '#ffffff' },
      { name: 'Gray', value: 'gray', hex: '#6b7280' }
    ],
    sizes: ['Small', 'Medium', 'Large', 'X-Large']
  },
  {
    id: 2,
    name: "Jeans",
    fullName: "SLIM FIT DENIM JEANS",
    price: "$59.99",
    oldPrice: null,
    discount: null,
    rating: 4.0,
    reviewCount: 189,
    description: "These slim fit denim jeans are crafted from premium quality denim fabric. They offer a comfortable fit with a modern silhouette that flatters any body type. Perfect for both casual and semi-formal occasions.",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246"
    ],
    colors: [
      { name: 'Dark Blue', value: 'darkblue', hex: '#1e40af' },
      { name: 'Light Blue', value: 'lightblue', hex: '#3b82f6' },
      { name: 'Black', value: 'black', hex: '#000000' }
    ],
    sizes: ['28', '30', '32', '34', '36']
  },
  {
    id: 3,
    name: "Hoodie",
    fullName: "PREMIUM COTTON HOODIE",
    price: "$79.99",
    oldPrice: "$99.99",
    discount: 20,
    rating: 5.0,
    reviewCount: 312,
    description: "This premium cotton hoodie combines comfort and style effortlessly. Made from high-quality materials, it features a soft inner lining and a modern fit. Perfect for layering or wearing on its own during cooler weather.",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea"
    ],
    colors: [
      { name: 'Charcoal', value: 'charcoal', hex: '#374151' },
      { name: 'Navy', value: 'navy', hex: '#1e3a8a' },
      { name: 'Olive', value: 'olive', hex: '#808000' }
    ],
    sizes: ['Small', 'Medium', 'Large', 'X-Large']
  },
  {
    id: 4,
    name: "Jacket",
    fullName: "CLASSIC DENIM JACKET",
    price: "$99.99",
    oldPrice: null,
    discount: null,
    rating: 4.5,
    reviewCount: 156,
    description: "This classic denim jacket is a timeless wardrobe essential. Made from durable denim fabric, it features a comfortable fit and versatile styling options. Perfect for transitioning between seasons and adding a casual edge to any outfit.",
    images: [
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923",
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923"
    ],
    colors: [
      { name: 'Classic Blue', value: 'blue', hex: '#2563eb' },
      { name: 'Black', value: 'black', hex: '#000000' },
      { name: 'Light Wash', value: 'lightwash', hex: '#60a5fa' }
    ],
    sizes: ['Small', 'Medium', 'Large', 'X-Large']
  }
]

// Function to get product by ID
export const getProductById = (id) => {
  return products.find(product => product.id === parseInt(id))
}

