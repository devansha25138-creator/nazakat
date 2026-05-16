import { useMemo } from "react";

export default function ThemeBackdrop({ theme }) {
  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, index) => ({
        left: `${(index * 29) % 100}%`,
        top: `${(index * 47) % 100}%`,
        duration: `${10 + (index % 7) * 1.8}s`,
        delay: `${-(index % 9) * 0.75}s`,
        scale: 0.55 + (index % 5) * 0.18,
      })),
    [],
  );

  return (
    <>
      <div
        className="theme-backdrop"
        style={{
          "--theme-bg": theme.bg,
          "--theme-glow": theme.glow,
        }}
      />
      <div className="particle-field" aria-hidden="true">
        {particles.map((particle, index) => (
          <span
            key={index}
            style={{
              left: particle.left,
              top: particle.top,
              "--duration": particle.duration,
              "--delay": particle.delay,
              transform: `scale(${particle.scale})`,
            }}
          />
        ))}
      </div>
    </>
  );
}
