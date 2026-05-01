import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ScrollTopBtn from './components/ScrollTopBtn'

import Home from './pages/Home'
import About from './pages/About'
import Chairman from './pages/Chairman'
import Principal from './pages/Principal'
import Vision from './pages/Vision'
import PrePrimary from './pages/PrePrimary'
import Primary from './pages/Primary'
import Middle from './pages/Middle'
import Senior from './pages/Senior'
import Results from './pages/Results'
import Admission from './pages/Admission'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import Infrastructure from './pages/Infrastructure'
import Fees from './pages/Fees'
import Notices from './pages/Notices'
import GeneralInfo from './pages/GeneralInfo'
import NotFound from './pages/NotFound'

export default function App() {
  const location = useLocation()

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about/chairman" element={<Chairman />} />
          <Route path="/about/principal" element={<Principal />} />
          <Route path="/about/vision" element={<Vision />} />
          <Route path="/academics/pre-primary" element={<PrePrimary />} />
          <Route path="/academics/primary" element={<Primary />} />
          <Route path="/academics/middle" element={<Middle />} />
          <Route path="/academics/senior" element={<Senior />} />
          <Route path="/academics/results" element={<Results />} />
          <Route path="/admission" element={<Admission />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/administration/infrastructure" element={<Infrastructure />} />
          <Route path="/administration/fees" element={<Fees />} />
          <Route path="/administration/notices" element={<Notices />} />
          <Route path="/administration/general" element={<GeneralInfo />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <ScrollTopBtn />
    </>
  )
}