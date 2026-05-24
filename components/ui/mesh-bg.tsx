"use client";

export function MeshBg() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div
        className="mesh-blob animate-gradient-shift"
        style={{
          top: "-10%",
          left: "-10%",
          width: "55vw",
          height: "55vw",
          background:
            "radial-gradient(circle at 30% 30%, #ff5a29 0%, transparent 60%)",
        }}
      />
      <div
        className="mesh-blob animate-gradient-shift"
        style={{
          top: "20%",
          right: "-15%",
          width: "50vw",
          height: "50vw",
          background:
            "radial-gradient(circle at 70% 30%, #a78bfa 0%, transparent 60%)",
          animationDelay: "-6s",
        }}
      />
      <div
        className="mesh-blob animate-gradient-shift"
        style={{
          bottom: "-20%",
          left: "20%",
          width: "60vw",
          height: "60vw",
          background:
            "radial-gradient(circle at 40% 60%, #b82d08 0%, transparent 65%)",
          animationDelay: "-12s",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
    </div>
  );
}
