import { Card } from "@/components/ui/card";
import { Shield, Check } from "lucide-react";

const faqs = [
  {
    question: "Preciso ter conhecimento bíblico?",
    answer: "Não. O material foi criado justamente para facilitar o entendimento."
  },
  {
    question: "O acesso é vitalício?",
    answer: "Sim. Após a compra, o material será seu para acessar quando quiser."
  },
  {
    question: "Como recebo o material?",
    answer: "Você receberá tudo diretamente no seu e-mail logo após a confirmação do pagamento."
  },
  {
    question: "Posso acessar pelo celular?",
    answer: "Sim. O material pode ser acessado pelo celular, tablet ou computador."
  },
  {
    question: "O material é em PDF?",
    answer: "Sim. Fácil de ler, estudar e imprimir."
  },
];

export default function GuaranteeSection() {
  return (
    <section className="py-6 md:py-8 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="p-6 mb-6 bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
            <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <Shield className="w-10 h-10 text-green-600 dark:text-green-400" />
              </div>

              <div className="flex-1">
                <h3 className="text-3xl font-serif font-semibold text-foreground mb-3">
                  Garantia de 7 Dias
                </h3>
                <p className="text-foreground leading-relaxed mb-2 font-semibold">
                  Você pode testar o material sem risco.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Se não gostar, devolvemos 100% do seu dinheiro dentro do prazo de garantia.
                </p>
              </div>
            </div>
          </Card>

          <div className="text-center mb-4">
            <h3 className="font-serif text-3xl font-semibold text-foreground mb-3">
              Perguntas Frequentes
            </h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card
                key={index}
                className="p-6"
                data-testid={`faq-${index}`}
              >
                <div className="flex items-start gap-4">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-foreground mb-1">
                      {faq.question}
                    </p>
                    <p className="text-muted-foreground">
                      {faq.answer}
                    </p>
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
