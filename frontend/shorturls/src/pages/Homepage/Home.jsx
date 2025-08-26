import '../../styles/App.css'
import Footer from '../../components/Footer'
import NavigationBar from '../../components/NavigationBar'
import HomeShortenURLHero from '../../components/HomeShortenURLHero'
import FeatureCards from '../../components/FeaturesCards/FeatureCards'
import PricingGrid from '../../components/Pricing/PricingGrid'

const Home = () => {
  return (
    <div>
      <NavigationBar />
            <HomeShortenURLHero />
            <FeatureCards />
            <PricingGrid />
        <Footer />
    </div>
  )
}

export default Home