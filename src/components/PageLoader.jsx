import React from "react";

const PageLoader = ({ text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full select-none">
      <style>{`
        @keyframes tileWave {
          0%, 100% { opacity: 0.12; transform: scale(0.75); }
          50%       { opacity: 1;    transform: scale(1);    }
        }
        @keyframes brandFade {
          0%, 100% { opacity: 0.5; }
          50%       { opacity: 1;   }
        }
      `}</style>

      {/* 3×3 Tile Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "7px",
          marginBottom: "28px",
        }}
      >
        {[...Array(9)].map((_, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const delay = (row + col) * 120; // diagonal wave
          return (
            <div
              key={i}
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "3px",
                background:
                  i % 2 === 0
                    ? "linear-gradient(135deg, #2563EB, #1d4ed8)"
                    : "linear-gradient(135deg, #93c5fd, #3b82f6)",
                animation: `tileWave 1.4s ease-in-out infinite`,
                animationDelay: `${delay}ms`,
              }}
            />
          );
        })}
      </div>

      {/* Brand Name */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "13px",
          fontWeight: "900",
          letterSpacing: "0.22em",
          color: "#111",
          textTransform: "uppercase",
          marginBottom: "6px",
          animation: "brandFade 1.4s ease-in-out infinite",
        }}
      >
        CÉRÀGRÈS <span style={{ color: "#2563EB" }}>LUXE</span>
      </p>

      {/* Sub text */}
      <p
        style={{
          fontSize: "10px",
          fontWeight: "700",
          letterSpacing: "0.15em",
          color: "#9ca3af",
          textTransform: "uppercase",
        }}
      >
        {text}
      </p>
    </div>
  );
};

export default PageLoader;
