import { Download, Faq, Footer } from './components/Bottom.jsx';
import { Nav } from './components/Chrome.jsx';
import Band from './components/Band.jsx';
import Delivery from './components/Delivery.jsx';
import Drivers from './components/Drivers.jsx';
import Hero from './components/Hero.jsx';
import Usa from './components/Usa.jsx';
import Safety from './components/Safety.jsx';
import Services from './components/Services.jsx';
import Showcase from './components/Showcase.jsx';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Band />
        <Showcase />
        <Services />
        <Usa />
        <Delivery />
        <Safety />
        <Drivers />
        <Download />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
