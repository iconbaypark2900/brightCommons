import { StarIcon } from '@heroicons/react/24/solid'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Environmental Activist',
    organization: 'Green Future Initiative',
    content: 'The carbon tracker has been a game-changer for our organization. We\'ve reduced our footprint by 40% in just 6 months using their templates.',
    rating: 5,
    avatar: '/images/avatars/sarah-chen.jpg'
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Executive Director',
    organization: 'Community Food Bank',
    content: 'The grant writing kit helped us secure $50,000 in funding. The templates and strategies are incredibly practical and effective.',
    rating: 5,
    avatar: '/images/avatars/marcus-rodriguez.jpg'
  },
  {
    name: 'Emily Watson',
    role: 'Sustainability Coordinator',
    organization: 'Local University',
    content: 'Finally, digital tools that align with our values. No hidden costs, no vendor lock-in, just honest, effective solutions.',
    rating: 5,
    avatar: '/images/avatars/emily-watson.jpg'
  },
  {
    name: 'David Kim',
    role: 'Founder',
    organization: 'EcoTech Solutions',
    content: 'The repair guides saved us thousands in equipment costs. The DIY approach is exactly what our community needed.',
    rating: 5,
    avatar: '/images/avatars/david-kim.jpg'
  },
  {
    name: 'Lisa Thompson',
    role: 'Program Manager',
    organization: 'Youth Development Center',
    content: 'The volunteer management kit streamlined our entire process. We can now focus on impact instead of administration.',
    rating: 5,
    avatar: '/images/avatars/lisa-thompson.jpg'
  },
  {
    name: 'James Wilson',
    role: 'Community Organizer',
    organization: 'Neighborhood Alliance',
    content: 'Bright Commons understands what nonprofits really need. Their products are practical, affordable, and genuinely helpful.',
    rating: 5,
    avatar: '/images/avatars/james-wilson.jpg'
  }
]

export default function Testimonials() {
  return (
    <div className="py-24 sm:py-32 bg-secondary-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-secondary-900 sm:text-4xl">
            Trusted by Change-Makers
          </h2>
          <p className="mt-4 text-lg leading-8 text-secondary-600">
            See how our digital tools are helping individuals and organizations create real, 
            measurable impact in their communities.
          </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-secondary-200">
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5 text-accent-400" />
                ))}
              </div>
              
              <blockquote className="text-secondary-700 mb-6 leading-relaxed">
                "{testimonial.content}"
              </blockquote>
              
              <div className="flex items-center space-x-4">
                <div className="h-12 w-12 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-lg">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="font-semibold text-secondary-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-secondary-600">
                    {testimonial.role}
                  </div>
                  <div className="text-sm text-primary-600 font-medium">
                    {testimonial.organization}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-secondary-200 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-secondary-900 mb-4">
              Join 500+ Organizations Making a Difference
            </h3>
            <p className="text-secondary-600 mb-6">
              From small community groups to large nonprofits, our tools are helping organizations 
              of all sizes maximize their impact and efficiency.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-primary-600">500+</div>
                <div className="text-sm text-secondary-600">Organizations</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600">$2M+</div>
                <div className="text-sm text-secondary-600">Funding Secured</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600">40%</div>
                <div className="text-sm text-secondary-600">Avg. Impact Increase</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600">98%</div>
                <div className="text-sm text-secondary-600">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
