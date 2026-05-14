import { GraduationCap, FileCheck, Users } from "lucide-react";

const benefits = [
  {
    icon: GraduationCap,
    title: "Entenda os Acontecimentos na Sequência Correta",
    description: "Descubra como os eventos bíblicos se conectam de forma lógica e organizada, sem se perder entre livros e períodos históricos."
  },
  {
    icon: FileCheck,
    title: "Linguagem Simples e Fácil de Compreender",
    description: "Mesmo que você tenha dificuldade para estudar a Bíblia, conseguirá acompanhar o conteúdo com clareza."
  },
  {
    icon: Users,
    title: "Ideal Para Qualquer Pessoa",
    description: "Perfeito para iniciantes, estudantes da Bíblia, líderes, professores ou qualquer pessoa que queira compreender melhor a história bíblica."
  }
];

export default function BenefitsSection() {
  return (
    <section className="py-6 md:py-8 bg-muted/30" id="benefits">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-primary mb-4">
            O Segredo Está na Organização Cronológica
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center space-y-4"
              data-testid={`benefit-${index}`}
            >
              <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                <benefit.icon className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
