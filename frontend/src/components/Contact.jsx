import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

export const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Telefone',
      content: '(11) 99999-9999',
      link: 'tel:+5511999999999',
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      content: '(11) 99999-9999',
      link: 'https://wa.me/5511999999999',
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: 'contato@montadorpro.com',
      link: 'mailto:contato@montadorpro.com',
    },
    {
      icon: MapPin,
      title: 'Localização',
      content: 'São Paulo - SP',
      link: null,
    },
  ];

  const workingHours = [
    { day: 'Segunda a Sexta', hours: '08:00 - 18:00' },
    { day: 'Sábado', hours: '08:00 - 14:00' },
    { day: 'Domingo', hours: 'Fechado' },
  ];

  return (
    <section id="contato" className="py-20 sm:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Contato</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Entre em Contato
            <span className="block gradient-text mt-2">Comigo</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Pronto para montar seus móveis? Entre em contato e solicite seu orçamento sem compromisso.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card 
                    key={index} 
                    className="p-6 bg-card border-border hover-lift group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                        {info.link ? (
                          <a 
                            href={info.link} 
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-sm text-muted-foreground">{info.content}</p>
                        )}
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Call to Action */}
            <Card className="p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Pronto para começar?</h3>
                  <p className="text-muted-foreground">Solicite seu orçamento agora mesmo pelo WhatsApp</p>
                </div>
                <Button 
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold flex-shrink-0"
                  onClick={() => window.open('https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20montagem%20de%20m%C3%B3veis.', '_blank')}
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Falar no WhatsApp
                </Button>
              </div>
            </Card>
          </div>

          {/* Working Hours */}
          <div>
            <Card className="p-6 bg-card border-border sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Horário de Atendimento</h3>
              </div>

              <div className="space-y-4">
                {workingHours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center py-3 border-b border-border last:border-0">
                    <span className="text-sm font-medium text-foreground">{schedule.day}</span>
                    <span className="text-sm text-muted-foreground">{schedule.hours}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  <span className="block font-semibold text-foreground mb-2">⚠️ Importante:</span>
                  Atendimentos realizados com hora marcada. Entre em contato para agendar sua montagem.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
