import { useEffect } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Ticker from './components/Ticker.jsx'
import Collection from './components/Collection.jsx'
import Street from './components/Street.jsx'
import Products from './components/products/Products.jsx'
import Merch from './components/merch/Merch.jsx'
import Footer from './components/Footer.jsx'
import { fitHeadings } from './fitText.js'
import { protectContent } from './protect.js'

export default function App() {
  useEffect(() => fitHeadings(), [])
  useEffect(() => protectContent(), [])

  return (
    <>
      <Header />
      <main>
        <div className="shell">
          <Hero />
          <Ticker />
          <Collection />
          <Street />
          <Products />
        </div>
        <Merch />
      </main>
      <Footer />
    </>
  )
}
