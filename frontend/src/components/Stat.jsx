function Stat({ label, value, sub }) {
  return (
    <div style={{ background: "#ffffff06", borderRadius: 10, padding: "14px 18px", border: "1px solid #ffffff08" }}>
      <div style={{ fontSize: 11, color: "#666", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: "#e8f5ea", fontFamily: "'JetBrains Mono', monospace" }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: "#444", marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

export default Stat;