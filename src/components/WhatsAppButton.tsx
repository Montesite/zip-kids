import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const WhatsAppButton = () => {
  const openWhatsApp = () => {
    const phone = '5596991776804';
    const message = 'Olá! Gostaria de saber mais sobre os produtos da Zip Kids.';
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <Button
      onClick={openWhatsApp}
      className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-brand-green hover:bg-brand-green/90 shadow-glow animate-bounce-slow"
      size="icon"
      aria-label="Conversar no WhatsApp"
    >
      <MessageCircle className="h-6 w-6 text-white" />
    </Button>
  );
};

export default WhatsAppButton;