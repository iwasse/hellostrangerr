import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useRef, useCallback, useEffect } from "react";
import cuteCatImg from "@/assets/cute-cat.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Date comigo?" },
      { name: "description", content: "Uma pergunta especial para uma pessoa especial" },
      { property: "og:title", content: "Date comigo?" },
      { property: "og:description", content: "Uma pergunta especial para uma pessoa especial" },
    ],
  }),
  component: Index,
});

function Index() {
  const [noPosition, setNoPosition] = useState<{ top: number; left: number } | null>(null);
  const [saidYes, setSaidYes] = useState(false);
  const [showFinalText, setShowFinalText] = useState(false);
  const yesButtonRef = useRef<HTMLButtonElement>(null);

  const moveNoButton = useCallback(() => {
    if (!yesButtonRef.current) return;

    const yesRect = yesButtonRef.current.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const btnW = 120;
    const btnH = 48;
    const padding = 20;
    const safeGap = 24; // extra space between buttons

    const maxTop = vh - btnH - padding * 2;
    const maxLeft = vw - btnW - padding * 2;

    // Try up to 20 times to find a non-overlapping position
    for (let attempt = 0; attempt < 20; attempt++) {
      const newTop = padding + Math.random() * Math.max(0, maxTop);
      const newLeft = padding + Math.random() * Math.max(0, maxLeft);

      const noRect = {
        top: newTop,
        left: newLeft,
        right: newLeft + btnW,
        bottom: newTop + btnH,
      };

      const yesSafe = {
        top: yesRect.top - safeGap,
        left: yesRect.left - safeGap,
        right: yesRect.right + safeGap,
        bottom: yesRect.bottom + safeGap,
      };

      const overlaps =
        noRect.left < yesSafe.right &&
        noRect.right > yesSafe.left &&
        noRect.top < yesSafe.bottom &&
        noRect.bottom > yesSafe.top;

      if (!overlaps) {
        setNoPosition({ top: newTop, left: newLeft });
        return;
      }
    }

    // Fallback: place it on the opposite side of the screen from "Sim"
    const yesCenterX = yesRect.left + yesRect.width / 2;
    const yesCenterY = yesRect.top + yesRect.height / 2;
    const fallbackLeft = yesCenterX < vw / 2 ? vw - btnW - padding * 2 : padding;
    const fallbackTop = yesCenterY < vh / 2 ? vh - btnH - padding * 2 : padding;
    setNoPosition({ top: fallbackTop, left: fallbackLeft });
  }, []);

  const handleYes = useCallback(() => {
    setSaidYes(true);
    setTimeout(() => setShowFinalText(true), 2500);
  }, []);

  return (
    <div
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4"
      style={{ backgroundColor: "oklch(0.97 0.012 25)" }}
    >
      {saidYes && <HeartRain />}

      <div className="z-10 flex flex-col items-center gap-6 text-center">
        {/* Cat Image */}
        <div className="relative">
          <img
            src={cuteCatImg}
            alt="Gatinho fofo"
            width={280}
            height={280}
            className="rounded-full border-4 border-primary/20 object-cover shadow-lg"
            style={{ width: 280, height: 280 }}
          />
          <div className="absolute -bottom-2 -right-2 text-4xl animate-bounce">💕</div>
        </div>

        {/* Question */}
        {!saidYes ? (
          <>
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Você teria um date comigo?
            </h1>

            {/* Buttons side by side */}
            <div className="relative flex items-center justify-center gap-4">
              <button
                ref={yesButtonRef}
                onClick={handleYes}
                className="relative z-20 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 text-base font-semibold text-primary-foreground shadow-md transition-transform hover:scale-105 active:scale-95"
              >
                Sim!
              </button>

              <button
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                className="inline-flex items-center justify-center rounded-full bg-secondary px-8 py-3 text-base font-semibold text-secondary-foreground shadow-sm transition-all hover:bg-secondary/80"
                style={
                  noPosition
                    ? {
                        position: "fixed",
                        top: noPosition.top,
                        left: noPosition.left,
                        zIndex: 30,
                      }
                    : undefined
                }
                aria-label="Não"
              >
                Não 😢
              </button>
              {noPosition && (
                <button
                  aria-hidden
                  tabIndex={-1}
                  className="pointer-events-none invisible inline-flex items-center justify-center rounded-full px-8 py-3 text-base font-semibold"
                >
                  Não 😢
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center gap-4 animate-fade-in">
            <h1 className="text-3xl font-bold text-primary animate-pulse">Eu sabia! 💖</h1>
            <p className="text-lg text-muted-foreground">
              Vou preparar algo especial para nós!
            </p>
            <div className="text-5xl">🐱❤️👫</div>

            {showFinalText && (
              <div className="mt-4 animate-fade-in flex flex-col items-center">
                <p className="text-xl font-semibold text-primary">
                  Você é a melhor parte do meu dia! 💕✨
                </p>
                <p className="mt-2 text-lg text-muted-foreground">
                  Não vejo a hora de te ver! 😍
                </p>
                <div className="mt-4 mb-8 text-6xl">🌹💋🥰</div>
                <Link
                  to="/agendar"
                  className="relative z-20 inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 text-lg font-bold text-primary-foreground shadow-lg transition-transform hover:scale-105 active:scale-95 animate-bounce"
                >
                  Escolher o horário do nosso date 📅
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Decorative hearts */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <HeartDecor top="10%" left="10%" size="lg" delay="0s" />
        <HeartDecor top="20%" left="85%" size="md" delay="1s" />
        <HeartDecor top="70%" left="8%" size="sm" delay="2s" />
        <HeartDecor top="80%" left="80%" size="md" delay="0.5s" />
        <HeartDecor top="50%" left="5%" size="lg" delay="1.5s" />
        <HeartDecor top="15%" left="50%" size="sm" delay="2.5s" />
        <HeartDecor top="85%" left="45%" size="sm" delay="3s" />
        <HeartDecor top="5%" left="70%" size="lg" delay="1.2s" />
        <HeartDecor top="60%" left="90%" size="sm" delay="0.8s" />
        <HeartDecor top="40%" left="15%" size="md" delay="2.2s" />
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

function HeartRain() {
  const [hearts, setHearts] = useState<
    { id: number; left: string; delay: string; duration: string; size: string; emoji: string }[]
  >([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 4}s`,
      duration: `${2 + Math.random() * 4}s`,
      size: Math.random() > 0.6 ? "text-2xl" : Math.random() > 0.3 ? "text-3xl" : "text-5xl",
      emoji: ["💖", "💕", "💗", "💓", "💘", "❤️", "🩷"][Math.floor(Math.random() * 7)],
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className={`absolute ${heart.size} animate-fall`}
          style={{
            left: heart.left,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            top: "-60px",
          }}
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  );
}
