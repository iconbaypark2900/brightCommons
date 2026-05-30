import Link from 'next/link'
import { 
  LeafIcon, 
  HeartIcon, 
  CubeIcon,
  ChartBarIcon,
  DocumentTextIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline'

const categories = [
  {
    name: 'Sustainability',
    description: 'Tools to reduce your environmental impact and live more sustainably',
    href: '/categories/sustainability',
    icon: LeafIcon,
    color: 'primary',
    products: [
      'Carbon Footprint Trackers',
      'DIY Repair Guides',
      'Eco-Living Templates'
    ]
  },
  {
    name: 'Nonprofit Tools',
    description: 'Essential resources for community organizations and nonprofits',
    href: '/categories/nonprofit',
    icon: HeartIcon,
    color: 'accent',
    products: [
      'Donor Management Templates',
      'Grant-Writing Guides',
      'Volunteer Management Kits'
    ]
  },
  {
    name: 'Bundles',
    description: 'Curated collections for maximum impact and value',
    href: '/categories/bundles',
    icon: CubeIcon,
    color: 'secondary',
    products: [
      'Impact Starter Pack',
      'Community Growth Kit',
      'Green Living Pack'
    ]
  }
]

const getColorClasses = (color: string) => {
  switch (color) {
    case 'primary':
      return {
        bg: 'bg-primary-50',
        icon: 'text-primary-600',
        button: 'btn-primary'
      }
    case 'accent':
      return {
        bg: 'bg-accent-50',
        icon: 'text-accent-600',
        button: 'btn-accent'
      }
    case 'secondary':
      return {
        bg: 'bg-secondary-50',
        icon: 'text-secondary-600',
        button: 'btn-secondary'
      }
    default:
      return {
        bg: 'bg-secondary-50',
        icon: 'text-secondary-600',
        button: 'btn-secondary'
      }
  }
}

export default function ProductCategories() {
  return (
    <div className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-secondary-900 sm:text-4xl">
            Choose Your Impact
          </h2>
          <p className="mt-4 text-lg leading-8 text-secondary-600">
            Our products are organized into three main categories, each designed to empower 
            different aspects of sustainable and community-focused living.
          </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {categories.map((category) => {
            const colors = getColorClasses(category.color)
            const Icon = category.icon
            
            return (
              <div key={category.name} className={`${colors.bg} rounded-2xl p-8 card-hover`}>
                <div className="flex items-center space-x-4 mb-6">
                  <div className={`p-3 rounded-xl bg-white ${colors.icon}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-secondary-900">
                    {category.name}
                  </h3>
                </div>
                
                <p className="text-secondary-600 mb-6">
                  {category.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-secondary-500 uppercase tracking-wider mb-3">
                    Popular Products
                  </h4>
                  <ul className="space-y-2">
                    {category.products.map((product) => (
                      <li key={product} className="flex items-center space-x-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${colors.icon.replace('text-', 'bg-')}`}></div>
                        <span className="text-sm text-secondary-700">{product}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Link href={category.href} className={`${colors.button} w-full justify-center`}>
                  Explore {category.name}
                </Link>
              </div>
            )
          })}
        </div>
        
        <div className="mt-16 text-center">
          <Link href="/products" className="btn-outline text-lg px-8 py-4">
            View All Products
          </Link>
        </div>
      </div>
    </div>
  )
}
