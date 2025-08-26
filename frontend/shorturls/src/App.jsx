import { useState } from 'react'
import './styles/App.css'
import {
  BrowserRouter as Router,
  Routes, Route, Link
} from 'react-router-dom'
import Footer from './components/Footer'
import NavigationBar from './components/NavigationBar'
import HomeShortenURLHero from './components/HomeShortenURLHero'
import FeatureCards from './components/FeaturesCards/FeatureCards'
import PricingGrid from './components/Pricing/PricingGrid'
import Home from './pages/Homepage/Home'
import Login from './pages/login/Login';
import SingUp from './pages/login/Singup'

function App() {

  return (
      <Router>
        <div className="container">
          <Routes>
            <Route path={'/'} element={<Home />}/>
            <Route path={'/login'} element={<Login />} />
            <Route path={'/signup'} element={<SingUp/>} />
          </Routes>
        </div>
      </Router>
  )
}

export default App
