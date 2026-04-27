import { useState } from "react";
import { ethers } from "ethers";
import Card from "../components/Card.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import { REGISTRY_ABI } from "../utils/constants.js";
import { getProvider, getSigner } from "../utils/helpers.js";

function DocumentPanel({ account, addToast, addresses }) {
  const [file, setFile] = useState(null);
  const [hash, setHash] = useState("");
  const [tokenURI, setTokenURI] = useState("");
  const [verifyHash, setVerifyHash] = useState("");
  const [verifyResult, setVerifyResult] = useState(null);
  const [tab, setTab] = useState("register");

  const computeHash = async (f) => {
    setFile(f);
    const buf = await f.arrayBuffer();
    const digest = await crypto.subtle.digest("SHA-256", buf);
    const hex = "0x" + Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
    setHash(hex);
    addToast("Hash SHA-256 calculado!", "success");
  };

  const registerDoc = async () => {
    if (!hash) return addToast("Selecione um arquivo", "error");
    if (!tokenURI) return addToast("Informe o Token URI", "error");
    try {
      const signer = await getSigner();
      const registry = new ethers.Contract(addresses.DocumentRegistry, REGISTRY_ABI, signer);
      addToast("Registrando documento...", "info");
      const tx = await registry.registerDocument(hash, "0x", tokenURI);
      await tx.wait();
      addToast("Documento registrado!", "success");
    } catch (e) { addToast("Erro: " + (e.reason || e.message), "error"); }
  };

  const verifyDoc = async () => {
    if (!verifyHash) return addToast("Informe o hash do documento", "error");
    try {
      const provider = getProvider();
      const registry = new ethers.Contract(addresses.DocumentRegistry, REGISTRY_ABI, provider);
      const res = await registry.verifyDocument(verifyHash);
      setVerifyResult({
        hash: res[0], signer: res[1], timestamp: Number(res[2]),
        tokenId: res[3].toString(), exists: res[5]
      });
    } catch (e) { addToast("Erro na verificação", "error"); }
  };

  return (
    <Card title="Registro de Documentos" icon="📄" accent="#f59e0b">
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["register", "verify"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "7px 16px", borderRadius: 6, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer",
            border: tab === t ? "1px solid #f59e0b55" : "1px solid transparent", background: tab === t ? "#f59e0b11" : "transparent",
            color: tab === t ? "#f59e0b" : "#555", fontFamily: "inherit"
          }}>{t === "register" ? "Registrar" : "Verificar"}</button>
        ))}
      </div>
      {tab === "register" ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={{ fontSize: 11, color: "#666", letterSpacing: "0.08em", textTransform: "uppercase", display: "block", marginBottom: 8 }}>Arquivo do Documento</label>
            <label style={{
              display: "flex", alignItems: "center", justifyContent: "center", border: "2px dashed #f59e0b33", borderRadius: 10, padding: "28px 20px",
              cursor: "pointer", color: "#f59e0b", fontSize: 13, flexDirection: "column", gap: 8, background: file ? "#f59e0b08" : "transparent"
            }}>
              <span style={{ fontSize: 28 }}>{file ? "📃" : "📁"}</span>
              <span>{file ? file.name : "Clique para selecionar ou arraste"}</span>
              <input type="file" style={{ display: "none" }} onChange={e => e.target.files[0] && computeHash(e.target.files[0])} />
            </label>
          </div>
          {hash && (
            <div style={{ background: "#0a0f0b", borderRadius: 8, padding: "10px 14px", border: "1px solid #f59e0b33" }}>
              <div style={{ fontSize: 10, color: "#f59e0b", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>SHA-256</div>
              <div style={{ fontSize: 11, color: "#aaa", fontFamily: "'JetBrains Mono', monospace", wordBreak: "break-all" }}>{hash}</div>
            </div>
          )}
          <Input label="Token URI (IPFS/Arweave)" value={tokenURI} onChange={setTokenURI} placeholder="ipfs://Qm…" />
          <Button onClick={registerDoc}>Registrar & Mintar NFT</Button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <Input label="Hash do Documento (bytes32)" value={verifyHash} onChange={setVerifyHash} placeholder="0x…" />
          <Button onClick={verifyDoc}>Verificar</Button>
          {verifyResult && (
            <div style={{ background: verifyResult.exists ? "#00ff9008" : "#ff6b6b08", border: `1px solid ${verifyResult.exists ? "#00ff9033" : "#ff6b6b33"}`, borderRadius: 10, padding: "16px 18px" }}>
              <div style={{ fontSize: 12, color: verifyResult.exists ? "#00ff90" : "#ff6b6b", fontWeight: 700, marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                {verifyResult.exists ? "✓ Documento Verificado" : "✗ Não Encontrado"}
              </div>
              {verifyResult.exists && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[["Signatário", verifyResult.signer], ["NFT Token ID", `#${verifyResult.tokenId}`], ["Registrado em", new Date(verifyResult.timestamp * 1000).toLocaleString("pt-BR")]].map(([k, v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                      <span style={{ color: "#666" }}>{k}</span>
                      <span style={{ color: "#c8e6c9", fontFamily: "'JetBrains Mono', monospace" }}>{v}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

export default DocumentPanel;