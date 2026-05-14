import { Search, HelpCircle, BookOpen, Link2, Target, Sprout, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const audiences = [
  { icon: Search, title: "Quer entender a Bíblia sem se perder" },
  { icon: HelpCircle, title: "Sempre teve dificuldade com a ordem dos acontecimentos" },
  { icon: BookOpen, title: "Deseja estudar a Bíblia de forma mais clara" },
  { icon: Link2, title: "Quer conectar eventos e personagens bíblicos" },
  { icon: Target, title: "Busca um estudo simples e objetivo" },
  { icon: Sprout, title: "Está começando sua caminhada bíblica" },
  { icon: Clock, title: "Deseja criar uma rotina de leitura e aprendizado" },
];

export default function TargetAudienceSection() {
  const handleCTA = () => {
    document.getElementById("content")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-6 md:py-8 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-primary mb-4">
            Esse Material é Para Você Que:
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {audiences.map((audience, index) => (
              <div
                key={index}
                className="text-center space-y-4"
                data-testid={`audience-${index}`}
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
                  <audience.icon className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {audience.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-8">
          <Button
            size="lg"
            onClick={handleCTA}
            data-testid="button-cta"
            className="bg-primary hover:bg-primary text-primary-foreground border-2 border-primary-border font-bold text-lg px-8"
          >
            QUERO MEU ACESSO AGORA
          </Button>
        </div>
      </div>
    </section>
  );
}
