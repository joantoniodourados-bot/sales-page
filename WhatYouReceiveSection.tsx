import { Card } from "@/components/ui/card";
import { BookOpen, Lightbulb, Calendar, Users, BookMarked } from "lucide-react";

const items = [
  {
    icon: BookOpen,
    title: "Resumo Cronológico da Bíblia",
    description: "Um material organizado para ajudar você a compreender a linha do tempo bíblica de maneira simples, prática e visual.",
    oldPrice: "R$97"
  },
  {
    icon: Lightbulb,
    title: "BÔNUS #1: Guia — Como Entender a Bíblia em Ordem Cronológica",
    description: "Aprenda como conectar os acontecimentos bíblicos sem confusão e compreender a sequência histórica da Bíblia.",
    oldPrice: "R$19",
    newPrice: "HOJE GRÁTIS"
  },
  {
    icon: Calendar,
    title: "BÔNUS #2: Plano de Estudo Bíblico de 30 Dias",
    description: "Siga um plano simples para criar constância e estudar a Bíblia de forma organizada.",
    oldPrice: "R$27",
    newPrice: "HOJE GRÁTIS"
  },
  {
    icon: Users,
    title: "BÔNUS #3: Resumo dos Principais Personagens Bíblicos",
    description: "Entenda quem foram os personagens mais importantes da Bíblia e qual foi seu papel na história.",
    oldPrice: "R$17",
    newPrice: "HOJE GRÁTIS"
  },
  {
    icon: BookMarked,
    title: "BÔNUS #4: Mini Guia dos Livros da Bíblia",
    description: "Descubra o propósito e o contexto dos principais livros bíblicos de forma resumida e fácil.",
    oldPrice: "R$12",
    newPrice: "HOJE GRÁTIS"
  },
];

export default function WhatYouReceiveSection() {
  return (
    <section className="py-6 md:py-8 bg-muted/30" id="what-you-receive">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-primary mb-4">
            O Que Você Vai Receber
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, index) => (
              <Card
                key={index}
                className="p-6 text-center hover-elevate active-elevate-2 transition-all"
                data-testid={`card-item-${index}`}
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-sm text-muted-foreground mb-3">
                        {item.description}
                      </p>
                    )}
                    {item.oldPrice && (
                      <div className="space-y-1">
                        <div className="text-sm text-red-600 line-through font-semibold">VALORADO EM {item.oldPrice}</div>
                        {item.newPrice && (
                          <div className="text-sm font-bold text-green-600">{item.newPrice}</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
