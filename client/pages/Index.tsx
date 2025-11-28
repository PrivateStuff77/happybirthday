import { useEffect, useState } from "react";
import {
  Download,
  Gift,
  Heart,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// THEME COLORS
const THEME_PINK = "#ffb3c6";
const THEME_WHITE = "#ffffff";

// ASSETS
const BACKGROUND_IMAGE = "bg2.jpg";
const BACKGROUND_MUSIC = "music.mp3";


const PDF_FILES = [
  { name: "Birthday Gift PDF 1", url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table.pdf" },
  { name: "Birthday Gift PDF 2", url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table.pdf" },
  { name: "Birthday Gift PDF 3", url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table.pdf" },
  { name: "Birthday Gift PDF 4", url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table.pdf" },
  { name: "Birthday Gift PDF 5", url: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/img/table.pdf" },
];

export default function Index() {
  const [confetti, setConfetti] = useState([]);
  const [balloons, setBalloons] = useState([]);
  const [sparkles, setSparkles] = useState([]);

  const [isMuted, setIsMuted] = useState(false);
  const [audioRef, setAudioRef] = useState<HTMLAudioElement | null>(null);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  // Confetti
  useEffect(() => {
    setConfetti(
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 1,
      }))
    );
  }, []);

  // Balloons
  useEffect(() => {
    setBalloons(
      Array.from({ length: 6 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 30 + 40,
        delay: Math.random() * 3,
        color: ["#ffc2d1", "#ffe5ec", "#ffb3c6", "#ffd6ff"][Math.floor(Math.random() * 4)],
      }))
    );
  }, []);

  // Sparkles
  useEffect(() => {
    setSparkles(
      Array.from({ length: 25 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 5 + 3,
        delay: Math.random() * 2,
      }))
    );
  }, []);

  // Music autoplay on click
  useEffect(() => {
    if (!audioRef) return;

    const startMusic = () => {
      audioRef.muted = false;
      audioRef.play().catch(() => {});
      window.removeEventListener("click", startMusic);
      window.removeEventListener("touchstart", startMusic);
    };

    window.addEventListener("click", startMusic);
    window.addEventListener("touchstart", startMusic);

    return () => {
      window.removeEventListener("click", startMusic);
      window.removeEventListener("touchstart", startMusic);
    };
  }, [audioRef]);

  const toggleMute = () => {
    if (audioRef) {
      isMuted ? audioRef.play() : audioRef.pause();
      setIsMuted(!isMuted);
    }
  };

  const toggleCard = (c: string) => setExpandedCard(expandedCard === c ? null : c);

  const downloadPDF = (url: string, filename: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
  };

  return (
    <div className="min-h-screen w-full overflow-hidden relative">

      {/* Load Pacifico + Poppins */}
      <link
        href="https://fonts.googleapis.com/css2?family=Pacifico&family=Poppins:wght@300;400;600&display=swap"
        rel="stylesheet"
      />

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${BACKGROUND_IMAGE})`, backgroundAttachment: "fixed" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Audio */}
      <audio ref={setAudioRef} src={BACKGROUND_MUSIC} autoPlay loop muted />

      {/* Sound Toggle */}
      <button
        onClick={toggleMute}
        className="fixed top-4 right-4 z-50 bg-white/90 shadow-xl rounded-full p-3"
      >
        {isMuted ? <VolumeX /> : <Volume2 />}
      </button>

      {/* CONFETTI */}
      {confetti.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-pink-300"
          style={{
            width: "6px",
            height: "6px",
            left: `${p.left}%`,
            top: "-10px",
            animation: `fall 3s linear both`,
            animationDelay: `${p.delay}s`,
          }}
        ></div>
      ))}

      {/* SPARKLES */}
      {sparkles.map((s) => (
        <div
          key={s.id}
          className="absolute sparkle"
          style={{
            width: `${s.size}px`,
            height: `${s.size}px`,
            left: `${s.left}%`,
            top: "120%",
            animation: `sparkleUp 6s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
          }}
        ></div>
      ))}

      {/* BALLOONS */}
      {balloons.map((b) => (
        <div
          key={b.id}
          style={{
            position: "absolute",
            left: `${b.left}%`,
            bottom: "-80px",
            width: `${b.size}px`,
            height: `${b.size * 1.3}px`,
            backgroundColor: b.color,
            borderRadius: "50% 50% 45% 45%",
            animation: `balloonUp 10s linear infinite`,
            animationDelay: `${b.delay}s`,
            boxShadow: "0 8px 20px rgba(255,120,150,0.25)",
          }}
        ></div>
      ))}

      {/* CONTENT */}
      <div className="relative z-20 px-5 pt-14 pb-32">

        {/* HEADER FIXED + CENTERED */}
        <div className="text-center" style={{ fontFamily: "Pacifico" }}>
          <div className="headline">
            <span className="line line-top">Happy</span>
            <span className="line line-bottom">Birthday</span>
          </div>

          <h2
            className="mt-4"
            style={{
              fontFamily: "Poppins",
              color: THEME_PINK,
              fontSize: "clamp(28px, 5vw, 48px)",
              fontWeight: 600,
              textShadow: "0 4px 16px rgba(0,0,0,0.3)",
            }}
          >
            Agrima
          </h2>

          <p
            className="mt-3"
            style={{
              fontFamily: "Poppins",
              color: "rgba(255,255,255,0.9)",
              fontSize: "clamp(15px, 3vw, 22px)",
            }}
          >
            Celebrating you today & always
          </p>
        </div>

        {/* CARDS */}
        <div className="max-w-3xl mx-auto mt-12 space-y-6">

          {/* WELCOME */}
          <div className="rounded-2xl bg-white/20 backdrop-blur-lg border border-white/20 shadow-xl">
            <button
              onClick={() => toggleCard("welcome")}
              className="w-full flex justify-between px-6 py-4"
            >
              <div className="flex gap-4 items-center">
                <Heart className="text-pink-300" />
                <h3 className="font-semibold text-white text-lg">Wishing You the Best</h3>
              </div>

              {expandedCard === "welcome" ? <ChevronUp className="text-white" /> : <ChevronDown className="text-white" />}
            </button>

            {expandedCard === "welcome" && (
              <div className="px-6 pb-5 text-white/90">
                Today is a celebration of the wonderful person you are, Agrima...
              </div>
            )}
          </div>


          {/* GIFTS */}
          <div className="rounded-2xl bg-white/20 backdrop-blur-lg border border-white/20 shadow-xl">
            <button
              onClick={() => toggleCard("gifts")}
              className="w-full flex justify-between px-6 py-4"
            >
              <div className="flex gap-4 items-center">
                <Gift className="text-white/90" />
                <h3 className="font-semibold text-white text-lg">Special Gifts</h3>
              </div>

              {expandedCard === "gifts" ? <ChevronUp className="text-white" /> : <ChevronDown className="text-white" />}
            </button>

            {expandedCard === "gifts" && (
              <div className="px-6 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {PDF_FILES.map((pdf, i) => (
                    <button
                      key={i}
                      onClick={() => downloadPDF(pdf.url, `Gift-${i + 1}.pdf`)}
                      className="bg-white text-pink-700 rounded-xl py-3 font-semibold shadow-md hover:scale-105 transition"
                    >
                      <Download className="inline mr-2" />
                      Gift {i + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(-20px) rotate(0deg); }
          100% { transform: translateY(110vh) rotate(360deg); opacity: 0; }
        }

        @keyframes balloonUp {
          0% { transform: translateY(0); opacity: 0.9; }
          100% { transform: translateY(-120vh); opacity: 0.4; }
        }

        @keyframes sparkleUp {
          0% { opacity: 0; transform: translateY(0) scale(0.7); }
          50% { opacity: 1; }
          100% { opacity: 0; transform: translateY(-100vh) scale(1); }
        }

        .sparkle {
          background: white;
          border-radius: 50%;
          box-shadow: 0 0 10px 4px rgba(255,255,255,0.8);
        }

        .headline {
          text-align: center;
        }

        .line {
          display: block;
          font-family: "Pacifico";
          color: white;
          text-shadow: 0 6px 18px rgba(0,0,0,0.35);
        }

        .line-top {
          font-size: clamp(48px, 13vw, 110px);
          line-height: 1;
        }

        .line-bottom {
          font-size: clamp(48px, 12vw, 110px);
          margin-top: 8px;
          line-height: 1;
        }

        @media (max-width: 420px) {
          .line-top {
            font-size: 50px;
          }
          .line-bottom {
            font-size: 50px;
            margin-top: 10px;
          }
        }
      `}</style>
    </div>
  );
}
