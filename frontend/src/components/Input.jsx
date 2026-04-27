function Input({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && <label style={{ fontSize: 11, color: "#666", letterSpacing: "0.08em", textTransform: "uppercase" }}>{label}</label>}
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{
          background: "#0a0f0b", border: "1px solid #1e2a20", borderRadius: 8, color: "#c8e6c9", padding: "10px 14px",
          fontSize: 13, fontFamily: "'JetBrains Mono', monospace", outline: "none", transition: "border-color .2s"
        }}
        onFocus={e => e.target.style.borderColor = "#00ff9055"}
        onBlur={e => e.target.style.borderColor = "#1e2a20"}
      />
    </div>
  );
}

export default Input;