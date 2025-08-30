import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Process from './components/Process';
import Productivity from './components/Productivity';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Features />
        <HowItWorks />
        <Process />
        <Productivity />
        <Testimonials />
      <Pricing />
      <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

export default App;
