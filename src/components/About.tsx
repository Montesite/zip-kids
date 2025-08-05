import { Card, CardContent } from '@/components/ui/card';
import { Heart, Leaf, Star, Users } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Vestindo com Amor',
      description: 'Nossa missão é sempre vestir com amor e oferecer o melhor aos nossos clientes.',
      color: 'text-brand-pink'
    },
    {
      icon: Star,
      title: 'Qualidade Garantida',
      description: 'Selecionamos cuidadosamente cada peça para garantir a melhor qualidade.',
      color: 'text-brand-yellow'
    },
    {
      icon: Leaf,
      title: 'Sustentabilidade',
      description: 'Comprometidos com práticas sustentáveis em toda nossa operação.',
      color: 'text-primary'
    },
    {
      icon: Users,
      title: 'Para Toda Família',
      description: 'Moda infantil, juvenil e adulta, além de perfumaria e casa.',
      color: 'text-brand-blue'
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Sobre a <span className="bg-gradient-primary bg-clip-text text-transparent">Zip Kids</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Uma história de amor pela moda e dedicação aos nossos clientes
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">Nossa História</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Em <strong className="text-primary">2021</strong>, iniciamos o sonho de trabalhar com vendas de roupas 
                voltado para o público infantil. Durante anos, nos dedicamos exclusivamente a esse segmento, 
                construindo uma base sólida de clientes satisfeitos.
              </p>
              <p>
                Em <strong className="text-primary">2024</strong>, renovamos nosso ambiente e expandimos nosso público-alvo. 
                Começamos a vender também perfumaria e roupas juvenis e adultas, uma decisão que tem dado 
                super certo e nos permitiu atender toda a família.
              </p>
              <p>
                Hoje, oferecemos uma ampla gama de produtos: <strong>roupas infantis, juvenis e adultas</strong>, 
                <strong> perfumaria</strong>, e <strong>cama, mesa e banho</strong>, sempre mantendo nosso 
                compromisso com a qualidade e sustentabilidade.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-primary rounded-2xl p-8 text-center text-white transform rotate-2 shadow-colorful">
              <h4 className="text-2xl font-bold mb-4">Nosso Slogan</h4>
              <p className="text-3xl font-bold italic">"Vestindo com Amor"</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-colorful transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-muted/50 flex items-center justify-center ${value.color}`}>
                  <value.icon className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold mb-2 text-foreground">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;