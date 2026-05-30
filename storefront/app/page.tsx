import Hero from './components/Hero'
import ProductCategories from './components/ProductCategories'
import FeaturedProducts from './components/FeaturedProducts'
import MissionSection from './components/MissionSection'
import Testimonials from './components/Testimonials'
import Newsletter from './components/Newsletter'
import Header from './components/Header'
import Footer from './components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <ProductCategories />
        <FeaturedProducts />
        <MissionSection />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}
