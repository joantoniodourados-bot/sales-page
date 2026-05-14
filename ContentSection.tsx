import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Lock, Mail, Shield, Infinity, Sparkles } from "lucide-react";
import mockupImg from "@assets/ChatGPT_Image_14_de_mai._de_2026,_00_08_57_1778728140426.png";

const items = [
  { title: "Resumo Cronológico da Bíblia", value: "R$97", icon: CheckCircle2 },
  { title: "Guia: Como Entender a Bíblia em Ordem Cronológica", value: "R$19", icon: CheckCircle2 },
  { title: "Plano de Estudo Bíblico de 30 Dias", value: "R$27", icon: CheckCircle2 },
  { title: "Resumo dos Principais Personagens Bíblicos", value: "R$17", icon: CheckCircle2 },
  { title: "Mini Guia dos Livros da Bíblia", value: "R$12", icon: CheckCircle2 },
  { title: "Garantia de 7 Dias", value: null, icon: Shield },
  { title: "Acesso Imediato", value: null, icon: Infinity },
  { title: "Atualizações Futuras", value: null, icon: Sparkles },
];

export default function ContentSection() {
  return (
    <section className="py-8 md:py-12 bg-background" id="content">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-primary mb-4">
            Recapitulando Tudo o Que Você Vai Receber Hoje
          </h2>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="p-6 md:p-8 border-0 shadow-none">
            <div className="flex justify-center mb-6">
              <img
                src={mockupImg}
                alt="Resumo Cronológico da Bíblia"
                className="max-w-full h-auto rounded-md"
                data-testid="img-product-preview"
              />
            </div>

            <div className="space-y-4 mb-8">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="text-left"
                  data-testid={`item-deliverable-${index}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <item.icon className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <p className="text-base md:text-lg text-foreground font-semibold">
                      {item.title}
                    </p>
                  </div>
                  {item.value && (
                    <p className="text-sm font-bold text-red-600 dark:text-red-500 line-through mt-1 ml-7">
                      VALORADO EM {item.value}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="pt-4 mb-6">
              <p className="text-center text-lg md:text-xl text-red-600 dark:text-red-500 line-through mb-2">
                DE R$172
              </p>
              <p className="text-center text-xl md:text-2xl font-semibold text-foreground mb-1">
                Hoje você terá acesso completo a tudo isso por apenas
              </p>
              <p className="text-center text-3xl md:text-4xl font-bold text-green-600 dark:text-green-500 mb-3">
                R$37,00
              </p>
              <p className="text-center text-sm text-muted-foreground mb-6">
                (Pagamento único)
              </p>
            </div>

            <Button
              className="w-full h-12 text-base md:text-lg font-bold mb-3"
              size="lg"
              data-testid="button-get-access"
              onClick={() => window.open("https://ggcheckout.app/checkout/v3/1Sknfq0lY9LOIPe7f250", "_blank")}
            >
              QUERO GARANTIR AGORA
            </Button>

            <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Lock className="w-4 h-4" />
                <span>Pagamento 100% Seguro</span>
              </div>
              <span>|</span>
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                <span>Acesso imediato por e-mail</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
