import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';
import { ArrowRight, ArrowLeft, Calculator, MessageCircle } from 'lucide-react';

export const BudgetSimulator = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    furnitureType: '',
    // Step 2
    quantity: '1',
    hasAssembly: 'sim',
    complexity: 'media',
    address: '',
    additionalInfo: '',
    // Contact
    name: '',
    phone: '',
  });

  const furnitureTypes = [
    { value: 'guarda-roupa', label: 'Guarda-roupa' },
    { value: 'cama', label: 'Cama' },
    { value: 'estante', label: 'Estante' },
    { value: 'rack', label: 'Rack para TV' },
    { value: 'mesa', label: 'Mesa' },
    { value: 'cadeiras', label: 'Cadeiras' },
    { value: 'armario-cozinha', label: 'Armário de Cozinha' },
    { value: 'escrivaninha', label: 'Escrivaninha' },
    { value: 'comoda', label: 'Cômoda' },
    { value: 'outro', label: 'Outro' },
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep = (currentStep) => {
    if (currentStep === 1) {
      if (!formData.furnitureType) {
        toast.error('Por favor, selecione o tipo de móvel');
        return false;
      }
    }
    if (currentStep === 2) {
      if (!formData.name || !formData.phone) {
        toast.error('Por favor, preencha nome e telefone');
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const generateWhatsAppMessage = () => {
    const furnitureLabel = furnitureTypes.find(f => f.value === formData.furnitureType)?.label || formData.furnitureType;
    
    let message = `*Orçamento de Montagem de Móveis*\n\n`;
    message += `*Nome:* ${formData.name}\n`;
    message += `*Telefone:* ${formData.phone}\n\n`;
    message += `*Detalhes do Serviço:*\n`;
    message += `• Tipo de móvel: ${furnitureLabel}\n`;
    message += `• Quantidade: ${formData.quantity}\n`;
    message += `• Possui instruções de montagem: ${formData.hasAssembly === 'sim' ? 'Sim' : 'Não'}\n`;
    message += `• Complexidade: ${formData.complexity === 'baixa' ? 'Baixa' : formData.complexity === 'media' ? 'Média' : 'Alta'}\n`;
    
    if (formData.address) {
      message += `• Endereço: ${formData.address}\n`;
    }
    
    if (formData.additionalInfo) {
      message += `\n*Informações Adicionais:*\n${formData.additionalInfo}`;
    }

    return encodeURIComponent(message);
  };

  const handleSubmit = () => {
    if (!validateStep(2)) return;
    
    const message = generateWhatsAppMessage();
    // Replace with your WhatsApp number (with country code, no + or spaces)
    const whatsappNumber = '5511999999999'; // Example: 55 11 99999-9999
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    toast.success('Redirecionando para WhatsApp...');
  };

  return (
    <section id="orcamento" className="py-20 sm:py-24 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Simulador de Orçamento</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Calcule o Valor da
            <span className="block gradient-text mt-2">Sua Montagem</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Preencha os dados em 3 etapas simples e receba seu orçamento diretamente no WhatsApp
          </p>
        </div>

        {/* Progress Steps */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-between">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                      step >= stepNumber
                        ? 'bg-primary text-primary-foreground shadow-lg'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {stepNumber}
                  </div>
                  <span className="text-xs mt-2 text-muted-foreground hidden sm:block">
                    {stepNumber === 1 && 'Tipo de Móvel'}
                    {stepNumber === 2 && 'Detalhes'}
                    {stepNumber === 3 && 'Finalizar'}
                  </span>
                </div>
                {stepNumber < 3 && (
                  <div
                    className={`h-1 flex-1 mx-2 rounded transition-all duration-300 ${
                      step > stepNumber ? 'bg-primary' : 'bg-muted'
                    }`}
                  ></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 bg-card border-border">
            {/* Step 1: Furniture Type Selection */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-foreground">Qual tipo de móvel?</h3>
                  <p className="text-muted-foreground">Selecione o tipo de móvel que precisa montar</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {furnitureTypes.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => handleInputChange('furnitureType', type.value)}
                      className={`p-4 rounded-lg border-2 text-left transition-all duration-200 ${
                        formData.furnitureType === type.value
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50 hover:bg-muted/50'
                      }`}
                    >
                      <span className="font-medium text-foreground">{type.label}</span>
                    </button>
                  ))}
                </div>

                <div className="flex justify-end pt-4">
                  <Button
                    onClick={nextStep}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Próxima Etapa
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 2: Details */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-foreground">Detalhes do Serviço</h3>
                  <p className="text-muted-foreground">Forneça mais informações sobre a montagem</p>
                </div>

                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <Label htmlFor="name" className="text-foreground">Nome Completo *</Label>
                    <Input
                      id="name"
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <Label htmlFor="phone" className="text-foreground">Telefone/WhatsApp *</Label>
                    <Input
                      id="phone"
                      placeholder="(11) 99999-9999"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  {/* Quantity */}
                  <div>
                    <Label htmlFor="quantity" className="text-foreground">Quantidade de Móveis</Label>
                    <Input
                      id="quantity"
                      type="number"
                      min="1"
                      placeholder="1"
                      value={formData.quantity}
                      onChange={(e) => handleInputChange('quantity', e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  {/* Has Assembly Instructions */}
                  <div>
                    <Label className="text-foreground">Possui manual de instruções?</Label>
                    <Select value={formData.hasAssembly} onValueChange={(value) => handleInputChange('hasAssembly', value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sim">Sim</SelectItem>
                        <SelectItem value="nao">Não</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Complexity */}
                  <div>
                    <Label className="text-foreground">Complexidade da Montagem</Label>
                    <Select value={formData.complexity} onValueChange={(value) => handleInputChange('complexity', value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="baixa">Baixa (móvel simples)</SelectItem>
                        <SelectItem value="media">Média (móvel padrão)</SelectItem>
                        <SelectItem value="alta">Alta (móvel complexo/planejado)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Address */}
                  <div>
                    <Label htmlFor="address" className="text-foreground">Endereço (Bairro/Cidade)</Label>
                    <Input
                      id="address"
                      placeholder="Ex: Vila Mariana, São Paulo"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  {/* Additional Info */}
                  <div>
                    <Label htmlFor="additionalInfo" className="text-foreground">Informações Adicionais</Label>
                    <Textarea
                      id="additionalInfo"
                      placeholder="Detalhes importantes sobre o móvel ou local..."
                      value={formData.additionalInfo}
                      onChange={(e) => handleInputChange('additionalInfo', e.target.value)}
                      className="mt-2 min-h-[100px]"
                    />
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <Button
                    onClick={prevStep}
                    variant="outline"
                    className="border-border"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Voltar
                  </Button>
                  <Button
                    onClick={nextStep}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Próxima Etapa
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3: Review & Submit */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-foreground">Revise seu Orçamento</h3>
                  <p className="text-muted-foreground">Confirme os dados e envie para WhatsApp</p>
                </div>

                <Card className="p-6 bg-muted/50 border-border">
                  <div className="space-y-4">
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Nome:</span>
                      <span className="font-medium text-foreground">{formData.name}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Telefone:</span>
                      <span className="font-medium text-foreground">{formData.phone}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Tipo de Móvel:</span>
                      <span className="font-medium text-foreground">
                        {furnitureTypes.find(f => f.value === formData.furnitureType)?.label}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Quantidade:</span>
                      <span className="font-medium text-foreground">{formData.quantity}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-muted-foreground">Complexidade:</span>
                      <span className="font-medium text-foreground">
                        {formData.complexity === 'baixa' ? 'Baixa' : formData.complexity === 'media' ? 'Média' : 'Alta'}
                      </span>
                    </div>
                    {formData.address && (
                      <div className="flex justify-between py-2 border-b border-border">
                        <span className="text-muted-foreground">Endereço:</span>
                        <span className="font-medium text-foreground">{formData.address}</span>
                      </div>
                    )}
                  </div>
                </Card>

                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Calculator className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground mb-1">Orçamento Personalizado</p>
                      <p className="text-sm text-muted-foreground">
                        Ao clicar em "Enviar para WhatsApp", você será redirecionado para conversar comigo. 
                        Vou calcular um orçamento personalizado baseado nas informações fornecidas.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <Button
                    onClick={prevStep}
                    variant="outline"
                    className="border-border"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Voltar
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                    size="lg"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Enviar para WhatsApp
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BudgetSimulator;
