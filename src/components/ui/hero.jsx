
import React, { useEffect, useRef } from "react";

export const Hero = ({
  title,
  subtitle,
  description,
  image,
  height = "55vh",
  imagePosition = "center",
}) => {
  const heroRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const background = imageRef.current;

    if (!hero || !background) return;

    let frame;
    let lastScroll = 0;

    const handleScroll = () => {
      if (frame) return;

      frame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();

        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const movement = Math.max(-45, Math.min(45, rect.top * -0.07));
          background.style.transform =
            `translate3d(0, ${movement}px, 0) scale(1.13)`;
        }

        frame = null;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="hero-znk relative flex items-end overflow-hidden bg-[#080913]"
      style={{
        height,
        minHeight: "280px",
        maxHeight: "560px",
      }}
    >
      {/* IMAGEN PRINCIPAL */}
      <div
        ref={imageRef}
        className="absolute inset-0 will-change-transform"
        style={{
          backgroundImage: `url(${image})`,
          backgroundPosition: imagePosition,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          transform: "scale(1.13)",
        }}
      />

      {/* OSCURECIMIENTO */}
      <div className="absolute inset-0 bg-black/30" />

      {/* VIÑETA CINEMATOGRÁFICA */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_15%,rgba(0,0,0,0.3)_100%)]" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#080913] via-black/10 to-black/20" />

      {/* LUZ AMBIENTAL */}
      <div className="hero-light absolute inset-0 pointer-events-none" />

      {/* SEGUNDA FUENTE DE ENERGÍA */}
      <div className="hero-light-secondary absolute inset-0 pointer-events-none" />

      {/* DESTELLO LUMINOSO */}
      <div className="hero-flash absolute inset-0 pointer-events-none" />

      {/* RAYOS DE ENERGÍA */}
      <div className="hero-energy absolute inset-0 pointer-events-none" />

      {/* PARTÍCULAS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 26 }).map((_, i) => (
          <span
            key={i}
            className="hero-particle absolute rounded-full bg-white"
            style={{
              left: `${(i * 37 + 11) % 100}%`,
              top: `${(i * 23 + 13) % 100}%`,
              width: `${i % 5 === 0 ? 4 : i % 3 === 0 ? 3 : 2}px`,
              height: `${i % 5 === 0 ? 4 : i % 3 === 0 ? 3 : 2}px`,
              animationDelay: `${(i % 9) * -1.5}s`,
              animationDuration: `${5 + (i % 6)}s`,
            }}
          />
        ))}
      </div>

      {/* ORBES LUMINOSOS */}
      <div className="hero-orb hero-orb-one pointer-events-none" />
      <div className="hero-orb hero-orb-two pointer-events-none" />
      <div className="hero-orb hero-orb-three pointer-events-none" />

      {/* CONTENIDO */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 pb-8 md:px-6 md:pb-10">

        {title && (
          <h1 className="hero-content hero-title text-xl font-semibold uppercase tracking-[0.1em] text-white sm:text-2xl md:text-3xl lg:text-4xl">
            {title}
          </h1>
        )}

        {subtitle && (
          <h2 className="hero-content hero-subtitle mt-0.5 text-sm font-medium tracking-[0.12em] text-white/85 sm:text-base md:mt-1 md:text-lg">
            {subtitle}
          </h2>
        )}

        {description && (
          <p className="hero-content hero-description mt-3 max-w-xl font-serif text-xs font-normal leading-6 tracking-wide text-white/80 sm:text-[13px] sm:leading-7">
            {description}
          </p>
        )}
      </div>

      <style>{`
        .hero-znk {
          isolation: isolate;
        }

        /* ILUMINACIÓN PRINCIPAL */
        .hero-light {
          background:
            radial-gradient(
              ellipse at 25% 45%,
              rgba(106, 91, 255, 0.22),
              transparent 55%
            ),
            radial-gradient(
              ellipse at 80% 25%,
              rgba(75, 145, 255, 0.16),
              transparent 50%
            );
          animation: heroAmbient 8s ease-in-out infinite alternate;
          mix-blend-mode: screen;
        }

        /* LUZ SECUNDARIA */
        .hero-light-secondary {
          background:
            radial-gradient(
              circle at 65% 75%,
              rgba(150, 90, 255, 0.18),
              transparent 40%
            );
          animation: heroAmbientSecondary 12s ease-in-out infinite alternate;
          mix-blend-mode: screen;
        }

        /* DESTELLO QUE RECORRE LA ESCENA */
        .hero-flash {
          background: linear-gradient(
            115deg,
            transparent 30%,
            rgba(255,255,255,0.025) 45%,
            rgba(160,150,255,0.10) 50%,
            transparent 65%
          );
          background-size: 220% 100%;
          animation: heroFlash 12s ease-in-out infinite;
          mix-blend-mode: screen;
        }

        /* RAYOS */
        .hero-energy {
          background:
            linear-gradient(
              115deg,
              transparent 0%,
              transparent 48%,
              rgba(140,120,255,0.07) 49%,
              transparent 50%
            ),
            linear-gradient(
              75deg,
              transparent 0%,
              transparent 70%,
              rgba(100,160,255,0.08) 71%,
              transparent 72%
            );
          background-size: 100% 100%;
          animation: heroEnergy 9s ease-in-out infinite alternate;
          mix-blend-mode: screen;
        }

        /* PARTÍCULAS */
        .hero-particle {
          opacity: 0;
          box-shadow:
            0 0 6px rgba(255,255,255,0.8),
            0 0 14px rgba(135,120,255,0.65);
          animation: heroParticles ease-in-out infinite;
        }

        /* ORBES */
        .hero-orb {
          position: absolute;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          filter: blur(65px);
          opacity: 0.12;
          pointer-events: none;
          mix-blend-mode: screen;
        }

        .hero-orb-one {
          background: #694cff;
          left: 10%;
          top: 10%;
          animation: heroOrbOne 13s ease-in-out infinite alternate;
        }

        .hero-orb-two {
          background: #367dff;
          right: 10%;
          top: 35%;
          animation: heroOrbTwo 16s ease-in-out infinite alternate;
        }

        .hero-orb-three {
          background: #a34cff;
          left: 50%;
          bottom: -100px;
          animation: heroOrbThree 11s ease-in-out infinite alternate;
        }

        /* ENTRADA DEL CONTENIDO */
        .hero-content {
          opacity: 0;
          animation: heroReveal 1s ease-out forwards;
        }

        .hero-title {
          animation-delay: 0.15s;
        }

        .hero-subtitle {
          animation-delay: 0.3s;
        }

        .hero-description {
          animation-delay: 0.45s;
        }

        @keyframes heroReveal {
          from {
            opacity: 0;
            transform: translateY(18px);
            filter: blur(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes heroAmbient {
          0% {
            opacity: 0.45;
            transform: scale(1);
          }
          100% {
            opacity: 1;
            transform: scale(1.18);
          }
        }

        @keyframes heroAmbientSecondary {
          0% {
            opacity: 0.25;
            transform: translate(-3%, 2%) scale(0.9);
          }
          100% {
            opacity: 0.85;
            transform: translate(3%, -2%) scale(1.2);
          }
        }

        @keyframes heroFlash {
          0%, 55% {
            background-position: 100% 0;
            opacity: 0;
          }
          70% {
            opacity: 1;
          }
          100% {
            background-position: -100% 0;
            opacity: 0;
          }
        }

        @keyframes heroEnergy {
          from {
            opacity: 0.3;
            transform: translateX(-1%);
          }
          to {
            opacity: 1;
            transform: translateX(1%);
          }
        }

        @keyframes heroParticles {
          0% {
            opacity: 0;
            transform: translate3d(0, 15px, 0) scale(0.5);
          }
          25% {
            opacity: 0.65;
          }
          70% {
            opacity: 0.35;
          }
          100% {
            opacity: 0;
            transform: translate3d(15px, -45px, 0) scale(1.2);
          }
        }

        @keyframes heroOrbOne {
          from {
            transform: translate(0, 0) scale(0.8);
          }
          to {
            transform: translate(100px, 40px) scale(1.3);
          }
        }

        @keyframes heroOrbTwo {
          from {
            transform: translate(0, 0) scale(1);
          }
          to {
            transform: translate(-90px, -45px) scale(1.4);
          }
        }

        @keyframes heroOrbThree {
          from {
            transform: translate(-40px, 0) scale(0.8);
          }
          to {
            transform: translate(50px, -60px) scale(1.3);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-content,
          .hero-particle,
          .hero-light,
          .hero-light-secondary,
          .hero-flash,
          .hero-energy,
          .hero-orb {
            animation: none !important;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
};
