import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import slide1 from "@assets/ChatGPT_Image_13_de_mai._de_2026,_23_34_18_1778726063836.png";
import slide2 from "@assets/ChatGPT_Image_13_de_mai._de_2026,_23_34_51_1778726095068.png";
import slide3 from "@assets/ChatGPT_Image_13_de_mai._de_2026,_23_35_08_1778726111699.png";
import slide4 from "@assets/ChatGPT_Image_13_de_mai._de_2026,_23_35_29_1778726132370.png";
import slide5 from "@assets/ChatGPT_Image_13_de_mai._de_2026,_23_35_41_1778726143939.png";
import slide6 from "@assets/ChatGPT_Image_13_de_mai._de_2026,_23_35_50_1778726154186.png";

const slides = [
  { src: slide1, alt: "Resumo Cronológico Da Bíblia - Capa" },
  { src: slide2, alt: "A Bíblia como uma única grande narrativa" },
  { src: slide3, alt: "A humanidade tenta se exaltar" },
  { src: slide4, alt: "Deus liberta Israel" },
  { src: slide5, alt: "A entrada na Terra Prometida" },
  { src: slide6, alt: "O pecado entra no mundo" },
];

const AUTO_ADVANCE_MS = 4000;

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [paused, next]);

  const handleCTA = () => {
    document.getElementById("content")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="w-full bg-red-600 text-white text-center py-2 text-sm font-bold tracking-wide sticky top-0 z-50">
        Desconto Aplicado • Somente Hoje!
      </div>
      <section className="bg-white py-8 md:py-12 overflow-x-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-5">

            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary leading-tight font-semibold">
              Entenda a Bíblia em{" "}
              <span className="text-accent">Ordem Cronológica</span>{" "}
              de Forma Simples e Sem Confusão
            </h1>

            <div className="flex justify-center">
              <div
                className="relative"
                style={{ width: "185px" }}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onTouchStart={() => setPaused(true)}
                onTouchEnd={() => setPaused(false)}
              >
                <div className="overflow-hidden rounded-2xl shadow-[0_20px_40px_-8px_rgba(0,0,0,0.35)]">
                  <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${current * 100}%)` }}
                  >
                    {slides.map((slide, i) => (
                      <div key={i} className="min-w-full">
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          className="w-full h-auto block"
                          loading={i === 0 ? "eager" : "lazy"}
                          fetchPriority={i === 0 ? "high" : "low"}
                          width={370}
                          height={524}
                          data-testid={`img-hero-slide-${i}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => { setPaused(true); prev(); }}
                  className="absolute -left-12 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white shadow transition"
                  data-testid="button-carousel-prev"
                  aria-label="Anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={() => { setPaused(true); next(); }}
                  className="absolute -right-12 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white shadow transition"
                  data-testid="button-carousel-next"
                  aria-label="Próximo"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex justify-center gap-2">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setPaused(true); setCurrent(i); }}
                  data-testid={`button-dot-${i}`}
                  className={`w-3 h-3 rounded-full transition-all ${
                    i === current ? "bg-primary scale-125" : "bg-primary/30"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>

            <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              A maneira mais fácil de visualizar os acontecimentos bíblicos na sequência correta, conectar personagens, entender contextos e finalmente compreender a história da Bíblia com clareza.
            </p>

            <Button
              size="lg"
              onClick={handleCTA}
              data-testid="button-cta"
              className="font-bold text-base md:text-lg px-10"
            >
              QUERO MEU ACESSO AGORA
            </Button>

          </div>
        </div>
      </section>
    </>
  );
}
