
import { Heart, Instagram, MessageCircle, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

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

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-background text-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/lovable-uploads/ecc4ec53-308a-48b1-a723-ba221e156b24.png" 
                alt="Zip Kids" 
                className="h-12 w-auto"
              />
            </div>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Desde 2021 vestindo famílias com amor. Oferecemos moda infantil, juvenil e adulta, 
              perfumaria e produtos para casa com qualidade e sustentabilidade.
            </p>
            <div className="flex items-center space-x-2 text-brand-green">
              <Heart className="w-4 h-4" />
              <span className="text-sm font-medium text-foreground">"Vestindo com Amor"</span>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-foreground">Links Rápidos</h3>
            <ul className="space-y-2">
              {[
                { href: '#inicio', label: 'Início' },
                { href: '#sobre', label: 'Sobre' },
                { href: '#servicos', label: 'Serviços' },
                { href: '#depoimentos', label: 'Depoimentos' },
                { href: '#localizacao', label: 'Localização' },
                { href: '#contato', label: 'Contato' },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-muted-foreground hover:text-brand-green transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-foreground">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-brand-blue mt-1 flex-shrink-0" />
                <div className="text-sm text-muted-foreground">
                  Rua Madre Paulina, 240<br />
                  Nova Esperança<br />
                  Laranjal do Jari - AP
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <MessageCircle className="w-4 h-4 text-brand-green flex-shrink-0" />
                <span className="text-sm text-muted-foreground">(96) 99177-6804</span>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-brand-yellow flex-shrink-0" />
                <span className="text-sm text-muted-foreground">fabiola.ljari@hotmail.com</span>
              </div>
            </div>

            {/* Redes Sociais */}
            <div className="mt-6">
              <h4 className="text-sm font-medium mb-3 text-foreground">Siga-nos</h4>
              <div className="flex space-x-3">
                <button
                  onClick={openWhatsApp}
                  className="w-8 h-8 bg-brand-green rounded-full flex items-center justify-center hover:bg-brand-green/80 transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={openInstagram}
                  className="w-8 h-8 bg-brand-pink rounded-full flex items-center justify-center hover:bg-brand-pink/80 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={sendEmail}
                  className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center hover:bg-brand-blue/80 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Linha de separação */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © {currentYear} F. Vasconcelos de Souza dos Santos Ltda. Todos os direitos reservados.
            </div>
            <div className="text-sm text-muted-foreground">
              Desenvolvido com <Heart className="w-4 h-4 text-brand-pink inline mx-1" /> para a Zip Kids
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
