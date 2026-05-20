import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import CredibilityStrip from '../components/sections/CredibilityStrip';
import EmployerWorkerSplit from '../components/sections/EmployerWorkerSplit';
import Industries from '../components/sections/Industries';
import TalentMarketplace from '../components/sections/TalentMarketplace';
import AppTeaser from '../components/sections/AppTeaser';
import CompanyValue from '../components/sections/CompanyValue';
import CTASection from '../components/sections/CTASection';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [location]);

  return (
    <div className="bg-[#0A0F1A] min-h-screen overflow-x-hidden">
      <Navbar />
      <div id="hero"><Hero /></div>
      <CredibilityStrip />
      <EmployerWorkerSplit />
      <div id="industries"><Industries /></div>
      <div id="workers"><TalentMarketplace /></div>
      <AppTeaser />
      <CompanyValue />
      <div id="cta"><CTASection /></div>
      <Footer showTicker />
    </div>
  );
}