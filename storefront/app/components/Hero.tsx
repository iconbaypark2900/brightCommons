import Link from 'next/link'
import { ArrowRightIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

const features = [
  'No predatory upsells',
  'Vendor-free infrastructure',
  'Instant digital delivery',
  'Ethical pricing model'
]

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-primary-50 to-accent-50 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/hero-pattern.svg')] bg-center bg-no-repeat bg-cover opacity-5"></div>
      
      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-secondary-900 sm:text-6xl">
            Digital Tools for{' '}
            <span className="text-primary-600">Impact</span>,{' '}
            <span className="text-accent-600">Without Lock-in</span>
          </h1>
          
          <p className="mt-6 text-lg leading-8 text-secondary-600 text-balance">
            Empowering individuals and nonprofits with ethical digital products that reduce waste, 
            strengthen communities, and promote sustainable living—all without corporate lock-in.
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="btn-primary text-lg px-8 py-4">
              Explore Products
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </Link>
            <Link href="/about" className="btn-outline text-lg px-8 py-4">
              Learn More
            </Link>
          </div>
          
          <div className="mt-12">
            <p className="text-sm font-semibold text-secondary-500 uppercase tracking-wider mb-4">
              Why Choose Bright Commons?
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {features.map((feature) => (
                <div key={feature} className="flex items-center space-x-2">
                  <CheckCircleIcon className="h-5 w-5 text-primary-600 flex-shrink-0" />
                  <span className="text-sm text-secondary-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-bounce-gentle"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-bounce-gentle" style={{ animationDelay: '1s' }}></div>
    </div>
  )
}
