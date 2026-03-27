import Header from '../components/landing/Header';
import Hero from '../components/landing/Hero';
import Features from '../components/landing/Features';
import Testimonials from '../components/landing/Testimonials';
import FAQ from '../components/landing/FAQ';
import OrderForm from '../components/landing/OrderForm';
import Footer from '../components/landing/Footer';

export default function LandingPage() {
  return (
    <div>
      <Header />
      <Hero />
      <Features />
      <Testimonials />
      <FAQ />
      <OrderForm />
      <Footer />
    </div>
  );
}
