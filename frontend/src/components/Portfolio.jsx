import React, { useState } from 'react';
import { Card } from './ui/card';

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('todos');

  const categories = [
    { id: 'todos', label: 'Todos' },
    { id: 'sala', label: 'Sala' },
    { id: 'quarto', label: 'Quarto' },
    { id: 'escritorio', label: 'Escritório' },
    { id: 'cozinha', label: 'Cozinha' },
  ];

  const projects = [
    {
      id: 1,
      category: 'sala',
      title: 'Estante Modular Completa',
      description: 'Montagem de estante de 3 módulos para sala de estar',
      time: '4 horas',
    },
    {
      id: 2,
      category: 'quarto',
      title: 'Guarda-roupa Planejado',
      description: 'Guarda-roupa de 6 portas com espelho',
      time: '6 horas',
    },
    {
      id: 3,
      category: 'escritorio',
      title: 'Home Office Completo',
      description: 'Mesa, estante e armário para escritório',
      time: '5 horas',
    },
    {
      id: 4,
      category: 'quarto',
      title: 'Cama Box Queen',
      description: 'Montagem de cama box com cabeçeira',
      time: '2 horas',
    },
    {
      id: 5,
      category: 'sala',
      title: 'Rack para TV 55"',
      description: 'Rack suspenso com painel para TV',
      time: '3 horas',
    },
    {
      id: 6,
      category: 'cozinha',
      title: 'Armários de Cozinha',
      description: 'Montagem de armários superiores e inferiores',
      time: '8 horas',
    },
  ];

  const filteredProjects = activeFilter === 'todos' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 sm:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Portfólio</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Trabalhos
            <span className="block gradient-text mt-2">Realizados</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Confira alguns dos móveis que já montei. Cada projeto é realizado com máximo cuidado e atenção aos detalhes.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category.id
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card 
              key={project.id} 
              className="overflow-hidden bg-card border-border hover-lift group cursor-pointer"
            >
              {/* Image Placeholder */}
              <div className="aspect-[4/3] bg-gradient-to-br from-muted via-card to-muted/50 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
                <svg className="w-16 h-16 text-muted-foreground/50 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium">
                    {categories.find(c => c.id === project.category)?.label}
                  </span>
                  <span className="text-xs text-muted-foreground">{project.time}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground">{project.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
