import { Download, Faq, Footer } from './components/Bottom.jsx';
import { Nav } from './components/Chrome.jsx';
import Delivery from './components/Delivery.jsx';
import Drivers from './components/Drivers.jsx';
import Hero from './components/Hero.jsx';
import Safety from './components/Safety.jsx';
import Services from './components/Services.jsx';
import Showcase from './components/Showcase.jsx';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Showcase />
        <Services />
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
