import React from 'react'

import Hero from './Hero'
import FeaturedProduct from './FeaturedProduct'
import PromoBanner from './PromoBanner'
import Benefits from './Benefits'
import Testimonials from './Testimonials'
import CustomerFavorites from './CustomerFavorites'

const Home = () => {
  return (
    <div>

    
        <Hero />
        <FeaturedProduct />
        <PromoBanner />
        <Benefits />
        <Testimonials />
        <CustomerFavorites />
    </div>
  )
}

export default Home