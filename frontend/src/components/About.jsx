import React from 'react';
import { Card } from './ui/card';
import { Award, Users, Clock, Shield } from 'lucide-react';

export const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Experiência',
      description: 'Mais de 5 anos montando móveis de todas as marcas e modelos'
    },
    {
      icon: Shield,
      title: 'Garantia',
      description: 'Todos os serviços com garantia de qualidade e segurança'
    },
    {
      icon: Clock,
      title: 'Pontualidade',
      description: 'Compromisso com prazos e horários agendados'
    },
    {
      icon: Users,
      title: 'Satisfação',
      description: '100% de aprovação dos clientes atendidos'
    },
  ];

  return (
    <section id="sobre" className="py-20 sm:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Sobre Mim</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Profissional Especializado em
            <span className="block gradient-text mt-2">Montagem de Móveis</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Sou um montador de móveis profissional com anos de experiência no mercado. 
            Minha missão é transformar seus móveis desmontados em peças funcionais e bem acabadas, 
            com todo o cuidado e atenção aos detalhes que seu investimento merece.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card 
                key={index} 
                className="p-6 bg-card border-border hover-lift group cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Detailed About */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-foreground">Por que escolher meu serviço?</h3>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                  <span className="text-primary font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Atendimento Personalizado</h4>
                  <p className="text-muted-foreground text-sm">Cada cliente é único. Adapto meu serviço às suas necessidades específicas.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                  <span className="text-primary font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Ferramentas Profissionais</h4>
                  <p className="text-muted-foreground text-sm">Utilizo apenas ferramentas de qualidade para garantir perfeição na montagem.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                  <span className="text-primary font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Preço Justo e Transparente</h4>
                  <p className="text-muted-foreground text-sm">Orçamentos claros sem surpresas. Você sabe exatamente o que está pagando.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <Card className="p-8 bg-gradient-to-br from-card to-muted border-border">
              <div className="space-y-6">
                <div>
                  <div className="text-5xl font-bold text-primary mb-2">500+</div>
                  <p className="text-muted-foreground">Móveis montados com sucesso</p>
                </div>
                <div className="h-px bg-border"></div>
                <div>
                  <div className="text-5xl font-bold text-primary mb-2">350+</div>
                  <p className="text-muted-foreground">Clientes satisfeitos</p>
                </div>
                <div className="h-px bg-border"></div>
                <div>
                  <div className="text-5xl font-bold text-primary mb-2">5+</div>
                  <p className="text-muted-foreground">Anos de experiência</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
