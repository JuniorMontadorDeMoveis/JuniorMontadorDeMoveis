import React from 'react';
import { Card } from './ui/card';
import { Star } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      name: 'Maria Silva',
      role: 'Cliente Residencial',
      content: 'Excelente profissional! Montou meu guarda-roupa planejado em tempo recorde. Muito cuidadoso e atencioso. Super recomendo!',
      rating: 5,
    },
    {
      name: 'João Santos',
      role: 'Cliente Comercial',
      content: 'Precisava montar vários móveis para meu escritório. O serviço foi impecável, rápido e com preço justo. Voltarei a contratar com certeza.',
      rating: 5,
    },
    {
      name: 'Ana Costa',
      role: 'Cliente Residencial',
      content: 'Pontual, educado e muito profissional. Montou a cozinha planejada completa. Ficou perfeito! Obrigada pelo excelente trabalho.',
      rating: 5,
    },
    {
      name: 'Carlos Oliveira',
      role: 'Cliente Residencial',
      content: 'Contratei para montar os móveis do quarto do meu filho. Além de rápido, deixou tudo muito bem montado e organizado. Recomendo!',
      rating: 5,
    },
    {
      name: 'Fernanda Lima',
      role: 'Cliente Residencial',
      content: 'Serviço de qualidade! Montou minha estante com muito cuidado e atenção aos detalhes. Preço justo e entrega rápida.',
      rating: 5,
    },
    {
      name: 'Ricardo Almeida',
      role: 'Cliente Comercial',
      content: 'Profissional sério e comprometido. Montou todos os móveis da loja no prazo combinado. Excelente custo-benefício!',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Depoimentos</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            O Que Dizem Meus
            <span className="block gradient-text mt-2">Clientes</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A satisfação dos meus clientes é minha maior conquista. Veja o que dizem sobre meu trabalho.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="p-6 bg-card border-border hover-lift group"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-semibold text-primary">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
