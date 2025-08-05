import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import Location from '@/components/Location';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const Index = () => {
  useEffect(() => {
    // Configurar meta tags para SEO
    document.title = 'Zip Kids - Moda Infantil, Juvenil e Adulta | Vestindo com Amor';
    
    // Meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Zip Kids: Moda infantil, juvenil e adulta desde 2021. Perfumaria e cama, mesa e banho. Qualidade e sustentabilidade. Laranjal do Jari - AP. Vestindo com amor!');
    }

    // Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'Zip Kids - Moda Infantil, Juvenil e Adulta | Vestindo com Amor');
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Desde 2021 oferecendo moda infantil, juvenil e adulta com qualidade e sustentabilidade. Perfumaria e produtos para casa. Laranjal do Jari - AP.');
    }

    // Twitter Card
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute('content', 'Zip Kids - Moda Infantil, Juvenil e Adulta');
    }

    // Adicionar structured data (JSON-LD)
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "ClothingStore",
      "name": "Zip Kids",
      "alternateName": "F. Vasconcelos de Souza dos Santos Ltda",
      "description": "Loja de moda infantil, juvenil e adulta, perfumaria e produtos para casa",
      "slogan": "Vestindo com Amor",
      "foundingDate": "2021",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Rua Madre Paulina, 240",
        "addressLocality": "Nova Esperança",
        "addressRegion": "Laranjal do Jari",
        "addressCountry": "BR",
        "postalCode": "68924-000"
      },
      "telephone": "+55-96-99177-6804",
      "email": "fabiola.ljari@hotmail.com",
      "sameAs": [
        "https://www.instagram.com/zipkids2021/"
      ],
      "openingHours": [
        "Mo-Fr 08:00-18:00",
        "Sa 08:00-16:00"
      ],
      "paymentAccepted": "Cash, Credit Card",
      "currenciesAccepted": "BRL"
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      // Cleanup structured data script
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <Location />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;