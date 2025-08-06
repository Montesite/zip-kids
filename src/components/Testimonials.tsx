
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Maria Silva',
      role: 'Mãe de 2 filhos',
      content: 'A Zip Kids é incrível! Sempre encontro roupas de qualidade para meus filhos. O atendimento é excelente e os preços são justos. Recomendo para todas as mães!',
      rating: 5,
      avatar: '👩‍💼'
    },
    {
      name: 'João Santos',
      role: 'Pai e Cliente',
      content: 'Desde que descobri a Zip Kids, não compro roupas em outro lugar. A variedade é grande e a qualidade é excepcional. Minha família toda se veste aqui!',
      rating: 5,
      avatar: '👨‍💼'
    },
    {
      name: 'Ana Costa',
      role: 'Cliente Fiel',
      content: 'Amo os perfumes que compro na Zip Kids! A qualidade é fantástica e o atendimento sempre muito carinhoso. Verdadeiramente vestem com amor!',
      rating: 5,
      avatar: '👩'
    },
    {
      name: 'Carlos Oliveira',
      role: 'Cliente Satisfeito',
      content: 'Excelente loja! Produtos de cama, mesa e banho de ótima qualidade. Já indiquei para vários amigos e todos ficaram satisfeitos.',
      rating: 5,
      avatar: '👨'
    },
    {
      name: 'Fernanda Lima',
      role: 'Mãe e Cliente',
      content: 'A Zip Kids cresceu muito desde 2021! Agora posso comprar para toda a família em um só lugar. Adorei a expansão dos produtos!',
      rating: 5,
      avatar: '👩‍🦱'
    },
    {
      name: 'Pedro Almeida',
      role: 'Cliente Recente',
      content: 'Descobri a loja recentemente e me surpreendi com a variedade e qualidade. O slogan "Vestindo com amor" realmente faz sentido!',
      rating: 5,
      avatar: '👨‍🦲'
    }
  ];

  return (
    <section id="depoimentos" className="py-20 bg-black/80 backdrop-blur-sm relative overflow-hidden">
      {/* Paint Splashes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-14 left-24 w-22 h-22 bg-brand-green/25 rounded-full animate-pulse"></div>
        <div className="absolute top-1/3 right-12 w-16 h-16 bg-brand-yellow/30 rounded-full animate-float"></div>
        <div className="absolute bottom-24 left-12 w-20 h-20 bg-brand-blue/20 rounded-full animate-bounce-slow"></div>
        <div className="absolute bottom-60 right-28 w-14 h-14 bg-brand-pink/35 rounded-full animate-pulse"></div>
        <div className="absolute top-2/3 left-1/2 w-18 h-18 bg-primary/20 rounded-full animate-float"></div>
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">
            O que nossos <span className="bg-gradient-primary bg-clip-text text-transparent">Clientes</span> dizem
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Depoimentos reais de quem confia na qualidade e no carinho da Zip Kids
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg hover:shadow-colorful transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white text-xl mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-card-foreground">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex items-center mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-yellow text-brand-yellow" />
                  ))}
                </div>

                <div className="relative">
                  <Quote className="w-6 h-6 text-brand-blue/30 absolute -top-2 -left-1" />
                  <p className="text-card-foreground italic pl-4">
                    "{testimonial.content}"
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-gradient-accent rounded-2xl p-8 text-white max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Faça parte da nossa família!</h3>
            <p className="text-lg opacity-90">
              Junte-se aos nossos clientes satisfeitos e descubra por que somos a escolha de tantas famílias.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
