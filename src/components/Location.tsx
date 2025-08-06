
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

const Location = () => {
  const openMap = () => {
    window.open('https://www.google.com/maps/place/R.+Me.+Paulina,+Laranjal+do+Jari+-+AP,+68924-000/@-0.8428726,-52.5135552,17z/data=!3m1!4b1!4m6!3m5!1s0x929ca54a6df36b67:0x7589f24f3204c023!8m2!3d-0.842878!4d-52.5109803!16s%2Fg%2F11qzxmt92d?entry=ttu&g_ep=EgoyMDI1MDcyOC4wIKXMDSoASAFQAw%3D%3D', '_blank');
  };

  const openWhatsApp = () => {
    const phone = '5596991776804';
    const message = 'Olá! Gostaria de visitar a loja. Vocês estão abertos?';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="localizacao" className="py-20 bg-black/80 backdrop-blur-sm relative overflow-hidden">
      {/* Paint Splashes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 right-20 w-20 h-20 bg-brand-pink/25 rounded-full animate-float"></div>
        <div className="absolute bottom-28 left-24 w-16 h-16 bg-brand-blue/30 rounded-full animate-pulse"></div>
        <div className="absolute top-1/2 left-16 w-18 h-18 bg-brand-yellow/20 rounded-full animate-bounce-slow"></div>
        <div className="absolute bottom-12 right-32 w-14 h-14 bg-primary/35 rounded-full animate-float"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">
            Nossa <span className="bg-gradient-primary bg-clip-text text-transparent">Localização</span>
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Venha nos visitar e conhecer pessoalmente nossos produtos
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Informações da Loja */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center text-white flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2 text-foreground">Endereço</h3>
                    <p className="text-card-foreground">
                      Rua Madre Paulina, 240<br />
                      Nova Esperança<br />
                      Laranjal do Jari - AP
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-blue to-brand-pink flex items-center justify-center text-white flex-shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2 text-foreground">Contato</h3>
                    <p className="text-card-foreground mb-2">
                      <strong>WhatsApp:</strong> (96) 99177-6804
                    </p>
                    <p className="text-card-foreground">
                      <strong>Email:</strong> fabiola.ljari@hotmail.com
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-yellow to-primary flex items-center justify-center text-white flex-shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-2 text-foreground">Horário de Funcionamento</h3>
                    <div className="space-y-1 text-card-foreground">
                      <p><strong>Segunda a Sexta:</strong> 8h às 18h</p>
                      <p><strong>Sábado:</strong> 8h às 16h</p>
                      <p><strong>Domingo:</strong> Fechado</p>
                    </div>
                    <p className="text-sm text-brand-blue mt-2">
                      *Horários podem variar. Confirme via WhatsApp
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={openMap}
                size="lg"
                className="bg-gradient-primary hover:shadow-glow transform hover:scale-105 transition-all duration-300 flex-1"
              >
                <Navigation className="mr-2 w-5 h-5" />
                Abrir no Maps
              </Button>
              
              <Button 
                onClick={openWhatsApp}
                variant="outline"
                size="lg"
                className="border-2 border-primary hover:bg-primary hover:text-primary-foreground transform hover:scale-105 transition-all duration-300 flex-1"
              >
                <Phone className="mr-2 w-5 h-5" />
                Confirmar Horário
              </Button>
            </div>
          </div>

          {/* Mapa */}
          <div className="relative">
            <Card className="border-0 shadow-colorful overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-96 bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.9635441504743!2d-52.51355518255615!3d-0.8428726991920447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x929ca54a6df36b67%3A0x7589f24f3204c023!2sR.%20Me.%20Paulina%2C%20Laranjal%20do%20Jari%20-%20AP%2C%2068924-000!5e0!3m2!1spt-BR!2sbr!4v1704067200000!5m2!1spt-BR!2sbr"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-lg"
                  ></iframe>
                  
                  {/* Overlay com informações */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-brand-green rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium text-foreground">Zip Kids</span>
                    </div>
                    <p className="text-xs text-card-foreground">Rua Madre Paulina, 240</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
