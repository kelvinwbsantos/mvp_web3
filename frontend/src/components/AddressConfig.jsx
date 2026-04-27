import { useState } from "react";
import Button from "./Button.jsx";
import Input from "./Input.jsx";

function AddressConfig({ addresses, onChange, onClose }) {
  const [local, setLocal] = useState({ ...addresses });
  const keys = Object.keys(addresses);
  return (
    <div style={{ position: "fixed", inset: 0, background: "#000000cc", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ background: "#0d0d0d", border: "1px solid #1e2a20", borderRadius: 16, padding: "32px", width: "100%", maxWidth: 520 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h3 style={{ margin: 0, fontSize: 14, color: "#00ff90", textTransform: "uppercase", letterSpacing: "0.12em" }}>⚙️ Endereços dos Contratos</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#666", cursor: "pointer", fontSize: 20 }}>✕</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {keys.map(k => <Input key={k} label={k} value={local[k]} onChange={v => setLocal(p => ({ ...p, [k]: v }))} placeholder="0x…" />)}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <Button onClick={() => { onChange(local); onClose(); }}>Salvar</Button>
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
        </div>
      </div>
    </div>
  );
}

export default AddressConfig;