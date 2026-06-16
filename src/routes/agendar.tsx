import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/agendar")({
  head: () => ({
    meta: [
      { title: "Nosso Date - Agendar Horário" },
      { name: "description", content: "Escolha o melhor horário para o nosso date!" },
    ],
  }),
  component: Agendar,
});

function Agendar() {
  // A URL do seu Calendly. Ex: "https://calendly.com/seu-usuario/nosso-date"
  // Substitua este link pelo link real do seu evento no Calendly
  const calendlyUrl = "https://calendly.com/guilherme-iwasse/30min?hide_event_type_details=1&hide_gdpr_banner=1";

  return (
    <div
      className="relative flex min-h-screen flex-col items-center py-10 px-4"
      style={{ backgroundColor: "oklch(0.97 0.012 25)" }}
    >
      <div className="z-10 w-full max-w-lg flex flex-col items-center gap-6">
        <div className="w-full flex items-center justify-start">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-2 text-sm font-medium text-secondary-foreground shadow-sm transition-all hover:bg-secondary/80"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        </div>

        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-primary">
            Reserve o melhor horário para nós 💖
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Escolha o dia e hora que ficar melhor para você.
          </p>
        </div>

        {/* Calendly Inline Widget */}
        <div className="w-full h-[550px] md:h-[650px] rounded-xl overflow-hidden shadow-2xl border-4 border-primary/20 bg-background/50 backdrop-blur-sm relative">
          <iframe
            src={calendlyUrl}
            width="100%"
            height="100%"
            frameBorder="0"
            title="Agendar Date"
            className="absolute inset-0"
          ></iframe>
        </div>
      </div>

      {/* Decorative hearts background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <HeartDecor top="10%" left="10%" size="lg" delay="0s" />
        <HeartDecor top="20%" left="85%" size="md" delay="1s" />
        <HeartDecor top="70%" left="8%" size="sm" delay="2s" />
        <HeartDecor top="80%" left="80%" size="md" delay="0.5s" />
        <HeartDecor top="50%" left="5%" size="lg" delay="1.5s" />
      </div>
    </div>
  );
}

function HeartDecor({
  top,
  left,
  size,
  delay,
}: {
  top: string;
  left: string;
  size: "sm" | "md" | "lg";
  delay: string;
}) {
  const sizeMap = { sm: "text-lg", md: "text-2xl", lg: "text-4xl" };
  return (
    <span
      className={`absolute ${sizeMap[size]} opacity-20 animate-pulse`}
      style={{ top, left, animationDelay: delay }}
    >
      💕
    </span>
  );
}
