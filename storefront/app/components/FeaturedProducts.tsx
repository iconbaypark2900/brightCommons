import Link from 'next/link'
import { StarIcon, ArrowRightIcon } from '@heroicons/react/24/solid'
import { HeartIcon, DocumentTextIcon, ChartBarIcon } from '@heroicons/react/24/outline'

const featuredProducts = [
  {
    id: 'carbon-tracker',
    name: 'Carbon Footprint Tracker',
    description: 'Comprehensive Excel and Notion templates to track and reduce your environmental impact',
    price: 24.99,
    originalPrice: 34.99,
    rating: 4.8,
    reviewCount: 127,
    category: 'Sustainability',
    image: '/images/products/carbon-tracker.jpg',
    features: ['Excel & Notion versions', 'Automated calculations', 'Monthly reports', 'Goal setting'],
    badge: 'Best Seller'
  },
  {
    id: 'grant-writing-guide',
    name: 'Grant Writing Mastery Kit',
    description: 'Complete guide with templates, checklists, and proven strategies for nonprofit funding',
    price: 49.99,
    originalPrice: 69.99,
    rating: 4.9,
    reviewCount: 89,
    category: 'Nonprofit',
    image: '/images/products/grant-guide.jpg',
    features: ['50+ templates', 'Success strategies', 'Budget planning', 'Follow-up guides'],
    badge: 'New'
  },
  {
    id: 'impact-starter-pack',
    name: 'Impact Starter Pack',
    description: 'Everything you need to begin your sustainability journey and community impact',
    price: 79.99,
    originalPrice: 119.99,
    rating: 4.7,
    reviewCount: 203,
    category: 'Bundle',
    image: '/images/products/impact-pack.jpg',
    features: ['3 core products', 'Bonus resources', 'Community access', 'Lifetime updates'],
    badge: 'Bundle'
  }
]

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'Sustainability':
      return HeartIcon
    case 'Nonprofit':
      return DocumentTextIcon
    case 'Bundle':
      return ChartBarIcon
    default:
      return DocumentTextIcon
  }
}

const getBadgeColor = (badge: string) => {
  switch (badge) {
    case 'Best Seller':
      return 'badge-primary'
    case 'New':
      return 'badge-accent'
    case 'Bundle':
      return 'badge-secondary'
    default:
      return 'badge-secondary'
  }
}

export default function FeaturedProducts() {
  return (
    <div className="py-24 sm:py-32 bg-secondary-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-secondary-900 sm:text-4xl">
            Featured Products
          </h2>
          <p className="mt-4 text-lg leading-8 text-secondary-600">
            Discover our most popular digital tools, carefully crafted to make a real difference 
            in your sustainability journey and community impact.
          </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {featuredProducts.map((product) => {
            const CategoryIcon = getCategoryIcon(product.category)
            const badgeColor = getBadgeColor(product.badge)
            
            return (
              <div key={product.id} className="card card-hover group">
                <div className="relative">
                  <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-primary-100 to-accent-100 rounded-t-xl overflow-hidden">
                    <div className="flex items-center justify-center h-48">
                      <CategoryIcon className="h-16 w-16 text-primary-600" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className={`${badgeColor} text-xs font-medium`}>
                      {product.badge}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors">
                      <HeartIcon className="h-5 w-5 text-secondary-400 hover:text-red-500" />
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-sm font-medium text-primary-600">{product.category}</span>
                    <div className="flex items-center space-x-1">
                      <StarIcon className="h-4 w-4 text-accent-400" />
                      <span className="text-sm text-secondary-600">{product.rating}</span>
                      <span className="text-sm text-secondary-400">({product.reviewCount})</span>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                    {product.name}
                  </h3>
                  
                  <p className="text-secondary-600 mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-secondary-900 mb-2">Key Features:</h4>
                    <ul className="space-y-1">
                      {product.features.map((feature) => (
                        <li key={feature} className="flex items-center space-x-2 text-sm text-secondary-600">
                          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-secondary-900">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-lg text-secondary-400 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                    {product.originalPrice && (
                      <span className="text-sm font-medium text-primary-600">
                        Save ${product.originalPrice - product.price}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex space-x-3">
                    <Link 
                      href={`/products/${product.id}`}
                      className="flex-1 btn-primary justify-center"
                    >
                      View Details
                    </Link>
                    <button className="btn-outline px-4">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        <div className="mt-12 text-center">
          <Link href="/products" className="btn-outline text-lg px-8 py-4">
            View All Products
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
