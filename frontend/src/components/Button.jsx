function Button({ children, onClick, variant = "primary", disabled, small }) {
  const styles = {
    primary: { bg: "linear-gradient(135deg, #00c84a, #00ff90)", color: "#000", border: "none" },
    secondary: { bg: "transparent", color: "#00ff90", border: "1px solid #00ff9044" },
    danger: { bg: "transparent", color: "#ff6b6b", border: "1px solid #ff6b6b44" },
    ghost: { bg: "#ffffff08", color: "#aaa", border: "1px solid #ffffff10" },
  };
  const s = styles[variant];
  return (
    <button onClick={onClick} disabled={disabled}
      style={{
        background: s.bg, color: s.color, border: s.border, borderRadius: 8, padding: small ? "7px 14px" : "10px 20px",
        fontSize: small ? 11 : 13, fontWeight: 700, fontFamily: "inherit", letterSpacing: "0.06em", textTransform: "uppercase",
        cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.4 : 1, transition: "all .15s",
      }}
    >
      {children}
    </button>
  );
}

export default Button;