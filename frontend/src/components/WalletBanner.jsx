import Button from "./Button.jsx";
import { short } from "../utils/helpers.js";

function WalletBanner({ account, onConnect }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #0d160e 0%, #0a1a0b 100%)", border: "1px solid #1e3a22", borderRadius: 14, padding: "16px 24px",
      display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{
          width: 40, height: 40, borderRadius: "50%", background: account ? "linear-gradient(135deg, #00c84a, #00ff90)" : "#1a2a1c",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18
        }}>{account ? "✓" : "🦊"}</div>
        <div>
          <div style={{ fontSize: 11, color: "#555", textTransform: "uppercase", letterSpacing: "0.1em" }}>Carteira</div>
          <div style={{ fontSize: 14, color: account ? "#00ff90" : "#666", fontFamily: "'JetBrains Mono', monospace", marginTop: 2 }}>
            {account ? short(account) : "Não conectada"}
          </div>
        </div>
      </div>
      {!account && <Button onClick={onConnect}>Conectar MetaMask</Button>}
      {account && (
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00ff90", boxShadow: "0 0 8px #00ff90" }} />
          <span style={{ fontSize: 11, color: "#00ff90" }}>Conectado</span>
        </div>
      )}
    </div>
  );
}

export default WalletBanner;