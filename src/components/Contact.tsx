
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MessageCircle, Mail, Instagram, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.message) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha pelo menos o nome e a mensagem.",
        variant: "destructive"
      });
      return;
    }

    const phone = '5596991776804';
    const whatsappMessage = `Olá! Me chamo ${formData.name}.%0A%0AMensagem: ${formData.message}${formData.email ? `%0A%0AEmail: ${formData.email}` : ''}`;
    
    window.open(`https://wa.me/${phone}?text=${whatsappMessage}`, '_blank');
    
    // Reset form
    setFormData({ name: '', email: '', message: '' });
    
    toast({
      title: "Redirecionando para o WhatsApp",
      description: "Sua mensagem será enviada pelo WhatsApp."
    });
  };

  const openWhatsApp = () => {
    const phone = '5596991776804';
    const message = 'Olá! Gostaria de saber mais sobre os produtos da Zip Kids.';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  const openInstagram = () => {
    window.open('https://www.instagram.com/zipkids2021/', '_blank');
  };

  const sendEmail = () => {
    window.open('mailto:fabiola.ljari@hotmail.com?subject=Contato - Zip Kids', '_blank');
  };

  return (
    <section id="contato" className="py-20 bg-black/80 backdrop-blur-sm relative overflow-hidden">
      {/* Paint Splashes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-12 left-16 w-24 h-24 bg-brand-blue/20 rounded-full animate-bounce-slow"></div>
        <div className="absolute top-2/3 right-20 w-18 h-18 bg-brand-pink/30 rounded-full animate-float"></div>
        <div className="absolute bottom-20 left-28 w-16 h-16 bg-brand-yellow/25 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-12 w-20 h-20 bg-primary/20 rounded-full animate-float"></div>
        <div className="absolute bottom-1/2 left-1/2 w-14 h-14 bg-brand-green/35 rounded-full animate-bounce-slow"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">
            Entre em <span className="bg-gradient-primary bg-clip-text text-transparent">Contato</span>
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Estamos aqui para atender você da melhor forma possível
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Formulário de Contato */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-foreground">Envie sua Mensagem</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Nome *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Seu nome completo"
                    className="w-full"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email (opcional)
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="seu@email.com"
                    className="w-full"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                    Mensagem *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Digite sua mensagem aqui..."
                    className="w-full min-h-[120px]"
                    required
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full bg-gradient-primary hover:shadow-glow transform hover:scale-105 transition-all duration-300"
                >
                  <Send className="mr-2 w-5 h-5" />
                  Enviar via WhatsApp
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Formas de Contato */}
          <div className="space-y-6">
            <Card className="border-0 shadow-lg hover:shadow-colorful transition-all duration-300 transform hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-green to-brand-blue flex items-center justify-center text-white flex-shrink-0">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground mb-1">WhatsApp</h4>
                    <p className="text-card-foreground text-sm mb-3">(96) 99177-6804</p>
                    <Button 
                      onClick={openWhatsApp}
                      size="sm"
                      className="bg-brand-green hover:bg-brand-green/90"
                    >
                      Conversar Agora
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-colorful transition-all duration-300 transform hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-pink to-brand-yellow flex items-center justify-center text-white flex-shrink-0">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground mb-1">Instagram</h4>
                    <p className="text-card-foreground text-sm mb-3">@zipkids2021</p>
                    <Button 
                      onClick={openInstagram}
                      size="sm"
                      className="bg-brand-pink hover:bg-brand-pink/90"
                    >
                      Seguir
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-colorful transition-all duration-300 transform hover:-translate-y-1">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-blue to-primary flex items-center justify-center text-white flex-shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground mb-1">Email</h4>
                    <p className="text-card-foreground text-sm mb-3">fabiola.ljari@hotmail.com</p>
                    <Button 
                      onClick={sendEmail}
                      size="sm"
                      variant="outline"
                      className="border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      Enviar Email
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Call to Action */}
            <div className="bg-gradient-rainbow rounded-2xl p-6 text-white text-center">
              <h4 className="text-xl font-bold mb-2">Atendimento Personalizado</h4>
              <p className="text-sm opacity-90 mb-4">
                Nossa equipe está pronta para atender você com todo carinho e atenção que você merece.
              </p>
              <p className="text-xs opacity-75">
                Respondemos rapidamente pelo WhatsApp!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
