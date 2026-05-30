import { 
  ShieldCheckIcon, 
  HeartIcon, 
  LightBulbIcon,
  GlobeAltIcon,
  UserGroupIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

const values = [
  {
    name: 'Ethical by Design',
    description: 'No predatory upsells, dark patterns, or corporate lock-in. We believe in transparent, fair pricing.',
    icon: ShieldCheckIcon,
    color: 'primary'
  },
  {
    name: 'Community First',
    description: 'Every product is designed to strengthen communities and empower individuals to make a difference.',
    icon: HeartIcon,
    color: 'accent'
  },
  {
    name: 'Sustainable Impact',
    description: 'Our tools help reduce waste, track environmental impact, and promote sustainable living practices.',
    icon: GlobeAltIcon,
    color: 'primary'
  },
  {
    name: 'Accessible Innovation',
    description: 'Complex solutions made simple. We make powerful tools accessible to everyone, not just tech experts.',
    icon: LightBulbIcon,
    color: 'accent'
  },
  {
    name: 'Nonprofit Empowerment',
    description: 'Specialized resources for nonprofits and community organizations to maximize their impact.',
    icon: UserGroupIcon,
    color: 'secondary'
  },
  {
    name: 'Data Ownership',
    description: 'You own your data. No vendor lock-in, no hidden subscriptions, no surprise fees.',
    icon: ChartBarIcon,
    color: 'secondary'
  }
]

const getColorClasses = (color: string) => {
  switch (color) {
    case 'primary':
      return {
        bg: 'bg-primary-50',
        icon: 'text-primary-600',
        border: 'border-primary-200'
      }
    case 'accent':
      return {
        bg: 'bg-accent-50',
        icon: 'text-accent-600',
        border: 'border-accent-200'
      }
    case 'secondary':
      return {
        bg: 'bg-secondary-50',
        icon: 'text-secondary-600',
        border: 'border-secondary-200'
      }
    default:
      return {
        bg: 'bg-secondary-50',
        icon: 'text-secondary-600',
        border: 'border-secondary-200'
      }
  }
}

export default function MissionSection() {
  return (
    <div className="py-24 sm:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-secondary-900 sm:text-4xl">
            Our Mission & Values
          </h2>
          <p className="mt-4 text-lg leading-8 text-secondary-600">
            We're building more than just a store—we're creating a movement toward ethical, 
            sustainable, and community-focused digital commerce.
          </p>
        </div>
        
        <div className="mt-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {values.map((value) => {
              const colors = getColorClasses(value.color)
              const Icon = value.icon
              
              return (
                <div key={value.name} className={`${colors.bg} rounded-2xl p-8 border ${colors.border}`}>
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-xl bg-white ${colors.icon}`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-secondary-900 mb-3">
                        {value.name}
                      </h3>
                      <p className="text-secondary-600 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8 lg:p-12">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-secondary-900 mb-4">
              Join the Movement
            </h3>
            <p className="text-lg text-secondary-600 mb-8 max-w-2xl mx-auto">
              Every purchase supports our mission to democratize access to tools that create 
              positive change. Together, we can build a more sustainable and connected world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/products" className="btn-primary text-lg px-8 py-4">
                Start Your Impact Journey
              </a>
              <a href="/about" className="btn-outline text-lg px-8 py-4">
                Learn More About Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
