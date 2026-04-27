import { useState, useEffect, useCallback } from "react";

// ─── Imports ───────────────────────────────────────────────────────────
import WalletBanner from "./components/WalletBanner.jsx";
import AddressConfig from "./components/AddressConfig.jsx";
import Toast from "./components/Toast.jsx";
import Button from "./components/Button.jsx";

import StakingPanel from "./panels/StakingPanel.jsx";
import DAOPanel from "./panels/DAOPanel.jsx";
import DocumentPanel from "./panels/DocumentPanel.jsx";
import TokenPanel from "./panels/TokenPanel.jsx";

import { ADDRESSES } from "./utils/constants.js";
import { short } from "./utils/helpers.js";

// ─── App Estrutura ──────────────────────────────────────────────────────
export default function TrustDApp() {
  const [account, setAccount] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [addresses, setAddresses] = useState(ADDRESSES);
  const [showConfig, setShowConfig] = useState(false);
  const [activeTab, setActiveTab] = useState("staking");

  const addToast = useCallback((msg, type = "info") => {
    const id = Date.now();
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000);
  }, []);

  const connectWallet = async () => {
    if (!window.ethereum) return addToast("MetaMask não encontrada! Instale a extensão.", "error");
    try {
      const [acc] = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(acc);
      addToast(`Conectado: ${short(acc)}`, "success");
    } catch { addToast("Conexão cancelada", "error"); }
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.request({ method: "eth_accounts" }).then(([acc]) => acc && setAccount(acc)).catch(() => {});
    }
  }, []);

  const tabs = [
    { id: "staking", label: "Staking", icon: "⚡" },
    { id: "dao", label: "DAO", icon: "🏛️" },
    { id: "docs", label: "Documentos", icon: "📄" },
    { id: "token", label: "Token", icon: "🪙" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; background: #080b09; color: #c8e6c9; font-family: 'Syne', sans-serif; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: .6; } }
        input::placeholder { color: #333; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb { background: #1e3a22; border-radius: 4px; }
      `}</style>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "-20%", left: "-10%", width: "60vw", height: "60vw", borderRadius: "50%", background: "radial-gradient(circle, #00ff9008 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "-10%", right: "-10%", width: "40vw", height: "40vw", borderRadius: "50%", background: "radial-gradient(circle, #7c3aed06 0%, transparent 70%)" }} />
      </div>
      <div style={{ position: "relative", zIndex: 1, minHeight: "100vh" }}>
        <header style={{ borderBottom: "1px solid #1e2a20", background: "#08090800", backdropFilter: "blur(20px)", padding: "0 32px", position: "sticky", top: 0, zIndex: 100 }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #00c84a, #00ff90)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900 }}>T</div>
              <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "0.06em", color: "#e8f5ea" }}>TRUST</span>
              <span style={{ fontSize: 11, color: "#555", letterSpacing: "0.15em", textTransform: "uppercase" }}>Protocol</span>
            </div>
            <button onClick={() => setShowConfig(true)} style={{ background: "#ffffff08", border: "1px solid #ffffff10", borderRadius: 8, color: "#666", fontSize: 11, padding: "6px 14px", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.08em", textTransform: "uppercase" }}>
              ⚙️ Contratos
            </button>
          </div>
        </header>
        <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px" }}>
          <WalletBanner account={account} onConnect={connectWallet} />
          <div style={{ display: "flex", gap: 4, marginBottom: 28, background: "#0a0f0b", borderRadius: 12, padding: 4, border: "1px solid #1e2a20" }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
                flex: 1, padding: "10px 8px", borderRadius: 9, fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", cursor: "pointer", border: "none", fontFamily: "inherit",
                background: activeTab === t.id ? "linear-gradient(135deg, #0d1f10, #0f2813)" : "transparent", color: activeTab === t.id ? "#00ff90" : "#444", boxShadow: activeTab === t.id ? "0 0 0 1px #00ff9022" : "none", transition: "all .2s"
              }}>
                <span style={{ marginRight: 6 }}>{t.icon}</span>{t.label}
              </button>
            ))}
          </div>
          <div style={{ animation: "fadeIn .25s ease" }}>
            {activeTab === "staking" && <StakingPanel account={account} addToast={addToast} addresses={addresses} />}
            {activeTab === "dao" && <DAOPanel account={account} addToast={addToast} addresses={addresses} />}
            {activeTab === "docs" && <DocumentPanel account={account} addToast={addToast} addresses={addresses} />}
            {activeTab === "token" && <TokenPanel account={account} addToast={addToast} addresses={addresses} />}
          </div>
          <footer style={{ marginTop: 48, paddingTop: 24, borderTop: "1px solid #1e2a20", textAlign: "center" }}>
            <div style={{ fontSize: 11, color: "#333", letterSpacing: "0.1em" }}>
              TRUST Protocol · Contratos Solidity ^0.8.28 · EVM Compatible
            </div>
          </footer>
        </main>
      </div>
      {showConfig && <AddressConfig addresses={addresses} onChange={setAddresses} onClose={() => setShowConfig(false)} />}
      <Toast toasts={toasts} />
    </>
  );
}