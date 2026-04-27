function Toast({ toasts }) {
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9999, display: "flex", flexDirection: "column", gap: 10 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          padding: "12px 20px", borderRadius: 8, fontSize: 13, fontFamily: "inherit",
          background: t.type === "error" ? "#ff3b3b22" : t.type === "success" ? "#00ff9022" : "#ffffff10",
          border: `1px solid ${t.type === "error" ? "#ff3b3b66" : t.type === "success" ? "#00ff9066" : "#ffffff22"}`,
          color: t.type === "error" ? "#ff6b6b" : t.type === "success" ? "#00ff90" : "#ccc",
          backdropFilter: "blur(12px)", maxWidth: 320,
          animation: "fadeIn .2s ease"
        }}>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

export default Toast;