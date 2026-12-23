import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import Portfolio from '@/components/sections/Portfolio';
import PhotoPortfolio from '@/components/sections/PhotoPortfolio';
import Services from '@/components/sections/Services';
import About from '@/components/sections/About';
import Collaborations from '@/components/sections/Collaborations';
import FinalCta from '@/components/sections/FinalCta';
import { showTestimonials } from '@/data/testimonials';

export default function App() {
  return <>
    <a className="skip-link" href="#portfolio">Vai al portfolio</a>
    <Navbar/>
    <main>
      <Hero/>
      <Portfolio/>
      <PhotoPortfolio/>
      <Services/>
      <About/>
      {showTestimonials && <Collaborations/>}
      <FinalCta/>
    </main>
    <Footer/>
  </>;
}
