import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Waves, Crown, Globe, Heart, Church, Map, Star } from "lucide-react";

const topics = [
  { icon: BookOpen, title: "A Criação e os Patriarcas" },
  { icon: Waves, title: "O Êxodo e a Formação de Israel" },
  { icon: Crown, title: "Juízes, Reis e Profetas" },
  { icon: Globe, title: "O Exílio e o Retorno" },
  { icon: Heart, title: "A Vida de Jesus em Ordem Cronológica" },
  { icon: Church, title: "O Início da Igreja Primitiva" },
  { icon: Map, title: "As Viagens Missionárias de Paulo" },
  { icon: Star, title: "Os Principais Eventos Bíblicos Conectados" },
];

export default function ShowcaseSection() {
  const handleCTA = () => {
    document.getElementById("content")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-6 md:py-8 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-primary">
            O Que Você Vai Entender
          </h2>

          <Card className="p-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topics.map((topic, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-md hover-elevate transition-all"
                  data-testid={`topic-${index}`}
                >
                  <topic.icon className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground text-sm font-semibold">{topic.title}</span>
                </div>
              ))}
            </div>
          </Card>

          <Button
            size="lg"
            onClick={handleCTA}
            data-testid="button-cta"
            className="bg-primary hover:bg-primary text-primary-foreground border-2 border-primary-border font-bold text-lg px-8"
          >
            QUERO GARANTIR MEU ACESSO
          </Button>
        </div>
      </div>
    </section>
  );
}
