function Card({ title, icon, children, accent = "#00ff90" }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #0d0d0d 0%, #111518 100%)",
      border: "1px solid #1e2a20", borderRadius: 16, padding: "28px 32px", position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }} />
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
        <h2 style={{ margin: 0, fontSize: 14, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: accent }}>{title}</h2>
      </div>
      {children}
    </div>
  );
}

export default Card;