import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    const element = document.querySelector('#contato');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-brand-blue/20 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-brand-pink/20 rounded-full animate-bounce-slow"></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-brand-yellow/20 rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-10 w-12 h-12 bg-primary/20 rounded-full animate-bounce-slow"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Logo */}
          <div className="mb-8 animate-fade-in-up">
            <img 
              src="/lovable-uploads/ecc4ec53-308a-48b1-a723-ba221e156b24.png" 
              alt="Zip Kids - Moda Infantil" 
              className="h-32 lg:h-40 mx-auto mb-6 drop-shadow-lg"
            />
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <span className="bg-gradient-rainbow bg-clip-text text-transparent bg-size-200 animate-gradient-shift">
              Vestindo com Amor
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg lg:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Desde 2021 oferecendo moda infantil, juvenil e adulta com qualidade e sustentabilidade. 
            Agora também com perfumaria e cama, mesa e banho!
          </p>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-4 mb-10 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2 shadow-colorful">
              <Heart className="w-5 h-5 text-brand-pink" />
              <span className="text-sm font-medium">Moda Infantil</span>
            </div>
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2 shadow-colorful">
              <Sparkles className="w-5 h-5 text-brand-blue" />
              <span className="text-sm font-medium">Roupas Juvenil & Adulto</span>
            </div>
            <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm rounded-full px-4 py-2 shadow-colorful">
              <Heart className="w-5 h-5 text-brand-yellow" />
              <span className="text-sm font-medium">Perfumaria</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <Button 
              onClick={scrollToContact}
              size="lg"
              className="bg-gradient-primary hover:shadow-glow transform hover:scale-105 transition-all duration-300"
            >
              Entre em Contato
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            
            <Button 
              variant="outline"
              size="lg"
              onClick={() => window.open('https://www.instagram.com/zipkids2021/', '_blank')}
              className="border-2 border-primary hover:bg-primary hover:text-primary-foreground transform hover:scale-105 transition-all duration-300"
            >
              Siga no Instagram
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-muted/20 to-transparent"></div>
    </section>
  );
};

export default Hero;