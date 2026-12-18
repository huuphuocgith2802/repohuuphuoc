import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import TrustedBy from './components/TrustedBy/TrustedBy';
import Features from './components/Features/Features';
import InteractiveDemo from './components/InteractiveDemo/InteractiveDemo';
import Testimonials from './components/Testimonials/Testimonials';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <InteractiveDemo />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
