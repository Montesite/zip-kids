
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Baby, Users, Sparkles, Home, MessageCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Baby,
      title: 'Moda Infantil',
      description: 'Roupas confortáveis e estilosas para bebês e crianças, com tecidos de qualidade e designs encantadores.',
      features: ['Roupas para bebês', 'Moda infantil', 'Tecidos macios', 'Designs divertidos'],
      color: 'text-brand-pink',
      gradient: 'bg-gradient-to-br from-brand-pink/10 to-brand-pink/5'
    },
    {
      icon: Users,
      title: 'Moda Juvenil e Adulta',
      description: 'Tendências atuais em roupas para jovens e adultos, combinando estilo, conforto e qualidade.',
      features: ['Roupas juvenis', 'Moda adulta', 'Tendências atuais', 'Estilos variados'],
      color: 'text-brand-blue',
      gradient: 'bg-gradient-to-br from-brand-blue/10 to-brand-blue/5'
    },
    {
      icon: Sparkles,
      title: 'Perfumaria',
      description: 'Fragrâncias especiais para toda a família, com opções delicadas e marcantes para cada ocasião.',
      features: ['Perfumes femininos', 'Fragrâncias masculinas', 'Perfumes infantis', 'Produtos importados'],
      color: 'text-brand-yellow',
      gradient: 'bg-gradient-to-br from-brand-yellow/10 to-brand-yellow/5'
    },
    {
      icon: Home,
      title: 'Cama, Mesa e Banho',
      description: 'Produtos para o lar com qualidade e design, tornando sua casa ainda mais aconchegante.',
      features: ['Jogos de cama', 'Toalhas de banho', 'Produtos de mesa', 'Decoração'],
      color: 'text-primary',
      gradient: 'bg-gradient-to-br from-primary/10 to-primary/5'
    }
  ];

  const openWhatsApp = () => {
    const phone = '5596991776804';
    const message = 'Olá! Gostaria de saber mais sobre os produtos da Zip Kids.';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="servicos" className="py-20 bg-black/80 backdrop-blur-sm relative overflow-hidden">
      {/* Paint Splashes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-16 w-24 h-24 bg-brand-blue/20 rounded-full animate-float"></div>
        <div className="absolute bottom-32 left-16 w-18 h-18 bg-brand-pink/30 rounded-full animate-bounce-slow"></div>
        <div className="absolute top-1/2 right-32 w-16 h-16 bg-brand-yellow/25 rounded-full animate-pulse"></div>
        <div className="absolute bottom-16 right-20 w-20 h-20 bg-primary/20 rounded-full animate-float"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">
            Nossos <span className="bg-gradient-primary bg-clip-text text-transparent">Serviços</span>
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Oferecemos uma ampla variedade de produtos para toda a família
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <Card key={index} className={`border-0 shadow-lg hover:shadow-colorful transition-all duration-300 transform hover:-translate-y-2 overflow-hidden ${service.gradient}`}>
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className={`w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center ${service.color} flex-shrink-0`}>
                    <service.icon className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                    <p className="text-card-foreground mb-4">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-card-foreground">
                          <div className={`w-2 h-2 rounded-full mr-3 ${service.color.replace('text-', 'bg-')}`}></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-gradient-primary rounded-2xl p-8 text-white max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Interessado em nossos produtos?</h3>
            <p className="mb-6 text-lg opacity-90">
              Entre em contato conosco pelo WhatsApp e descubra como podemos vestir você e sua família com amor!
            </p>
            <Button 
              onClick={openWhatsApp}
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 transform hover:scale-105 transition-all duration-300"
            >
              <MessageCircle className="mr-2 w-5 h-5" />
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
