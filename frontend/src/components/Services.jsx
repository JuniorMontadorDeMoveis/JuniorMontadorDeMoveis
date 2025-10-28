import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Sofa, Bed, BookOpen, Home, Package, Wrench } from 'lucide-react';

export const Services = () => {
  const services = [
    {
      icon: Sofa,
      title: 'Móveis de Sala',
      description: 'Estantes, racks, sofás, mesas de centro e todos os móveis para sua sala de estar.',
      features: ['Estantes modulares', 'Racks para TV', 'Mesas e cadeiras']
    },
    {
      icon: Bed,
      title: 'Móveis de Quarto',
      description: 'Camas, guarda-roupas, cômodas, criados-mudos e toda mobília de dormitórios.',
      features: ['Guarda-roupas', 'Camas box/beliche', 'Cômodas']
    },
    {
      icon: BookOpen,
      title: 'Móveis de Escritório',
      description: 'Escrivaninhas, estantes para livros, armários e móveis para home office.',
      features: ['Mesas de escritório', 'Estantes', 'Arquivos']
    },
    {
      icon: Home,
      title: 'Móveis de Cozinha',
      description: 'Armários, balcões, mesas e toda estrutura para sua cozinha.',
      features: ['Armários planejados', 'Balcões', 'Mesas de jantar']
    },
    {
      icon: Package,
      title: 'Móveis Planejados',
      description: 'Instalação de móveis sob medida de qualquer marca ou fabricante.',
      features: ['Todos os fabricantes', 'Qualquer tamanho', 'Projetos complexos']
    },
    {
      icon: Wrench,
      title: 'Desmontagem',
      description: 'Serviço de desmontagem cuidadosa para mudanças ou reorganização.',
      features: ['Desmontagem segura', 'Embalagem adequada', 'Remontagem']
    },
  ];

  return (
    <section id="servicos" className="py-20 sm:py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Serviços</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Montagem para Todos os
            <span className="block gradient-text mt-2">Tipos de Móveis</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Trabalho com móveis de todas as marcas e modelos. Seja para sua casa ou escritório, 
            tenho a solução perfeita para suas necessidades.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="p-6 bg-card border-border hover-lift group cursor-pointer"
              >
                <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-muted-foreground mb-6">Não encontrou o que procura?</p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <a href="#orcamento">Fale Comigo no WhatsApp</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
