export function IonTrail({ density = 18, opacity = 0.55 }: { density?: number; opacity?: number }) {
  const arr = Array.from({ length: density });
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ opacity }}>
      {arr.map((_, i) => {
        const top = (i * 53) % 100;
        const delay = (i * 0.43) % 7;
        const dur = 6 + ((i * 1.7) % 5);
        const size = 4 + ((i * 3) % 7);
        return (
          <span
            key={i}
            className="ion-particle"
            style={{
              top: `${top}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${dur}s`,
              width: size,
              height: size,
            }}
          />
        );
      })}
    </div>
  );
}
