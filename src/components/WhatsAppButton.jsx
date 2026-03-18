import React, { useState } from "react";

const WHATSAPP_NUMBER = "919716119547";
const MESSAGE = "Hello! I'm interested in your tile collections.";

const WhatsAppButton = () => {
  const [hovered, setHovered] = useState(false);

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "fixed",
        bottom: "28px",
        right: "28px",
        zIndex: 9999,
        display: "flex",
        alignItems: "center",
        gap: "10px",
        textDecoration: "none",
      }}
      aria-label="Chat on WhatsApp"
    >
      {/* Tooltip label */}
      <span
        style={{
          background: "#111",
          color: "#fff",
          fontSize: "12px",
          fontWeight: "700",
          padding: "6px 12px",
          borderRadius: "4px",
          whiteSpace: "nowrap",
          letterSpacing: "0.04em",
          opacity: hovered ? 1 : 0,
          transform: hovered ? "translateX(0)" : "translateX(8px)",
          transition: "opacity 0.25s ease, transform 0.25s ease",
          pointerEvents: "none",
        }}
      >
        Chat with us
      </span>

      {/* WhatsApp Button */}
      <div
        style={{
          width: "58px",
          height: "58px",
          borderRadius: "50%",
          background: "#25D366",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: hovered
            ? "0 8px 30px rgba(37,211,102,0.55)"
            : "0 4px 18px rgba(37,211,102,0.35)",
          transform: hovered ? "scale(1.12)" : "scale(1)",
          transition: "transform 0.25s ease, box-shadow 0.25s ease",
        }}
      >
        {/* WhatsApp SVG Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          width="30"
          height="30"
          fill="white"
        >
          <path d="M16.003 2.667C8.639 2.667 2.667 8.638 2.667 16c0 2.353.639 4.638 1.851 6.638L2.667 29.333l6.863-1.804A13.26 13.26 0 0016.003 29.333C23.364 29.333 29.333 23.362 29.333 16S23.364 2.667 16.003 2.667zm0 24a11.273 11.273 0 01-5.748-1.576l-.412-.245-4.073 1.071 1.09-3.973-.268-.41A11.253 11.253 0 014.667 16c0-6.252 5.085-11.333 11.336-11.333S27.333 9.748 27.333 16 22.253 26.667 16.003 26.667zm6.207-8.473c-.34-.17-2.012-.993-2.324-1.106-.311-.113-.538-.17-.765.17s-.878 1.106-1.078 1.333c-.198.227-.396.255-.736.085-.34-.17-1.435-.529-2.733-1.687-1.01-.9-1.692-2.013-1.89-2.353-.198-.34-.021-.524.149-.693.153-.152.34-.396.51-.594.17-.198.226-.34.34-.567.113-.227.057-.425-.028-.594-.085-.17-.765-1.843-1.048-2.522-.276-.662-.557-.572-.765-.582l-.651-.011c-.227 0-.594.085-.906.425s-1.189 1.163-1.189 2.836 1.217 3.29 1.386 3.517c.17.227 2.394 3.656 5.8 5.127.811.35 1.443.559 1.937.715.814.258 1.555.222 2.14.135.653-.097 2.012-.823 2.296-1.617.284-.794.284-1.474.198-1.617-.084-.142-.311-.227-.651-.397z" />
        </svg>
      </div>

      {/* Pulse Ring */}
      <style>{`
        @keyframes waPulse {
          0%   { transform: scale(1);   opacity: 0.6; }
          100% { transform: scale(1.7); opacity: 0;   }
        }
        .wa-pulse {
          position: absolute;
          width: 58px;
          height: 58px;
          border-radius: 50%;
          background: #25D366;
          animation: waPulse 1.8s ease-out infinite;
          pointer-events: none;
        }
      `}</style>
      <div
        className="wa-pulse"
        style={{ position: "absolute", right: 0, bottom: 0, zIndex: -1 }}
      />
    </a>
  );
};

export default WhatsAppButton;
