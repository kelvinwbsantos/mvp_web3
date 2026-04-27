import { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import Card from "../components/Card.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import { DAO_ABI } from "../utils/constants.js";
import { getProvider, getSigner, zeroAddr, timeLeft, fmt } from "../utils/helpers.js";

function DAOPanel({ account, addToast, addresses }) {
  const [proposals, setProposals] = useState([]);
  const [newDesc, setNewDesc] = useState("");
  const [newTarget, setNewTarget] = useState("");
  const [quorum, setQuorum] = useState("0");

  const fetchProposals = useCallback(async () => {
    if (!window.ethereum) return;
    try {
      const provider = getProvider();
      const dao = new ethers.Contract(addresses.SimpleDAO, DAO_ABI, provider);
      const count = await dao.proposalCount();
      setQuorum((await dao.quorum()).toString());

      const props = [];
      for (let i = 1; i <= Number(count); i++) {
        const p = await dao.proposals(i);
        props.push({
          id: i, proposer: p[0], target: p[1],
          description: p[4], deadline: Number(p[5]) * 1000,
          forVotes: p[6].toString(), againstVotes: p[7].toString(), executed: p[8]
        });
      }
      setProposals(props.reverse());
    } catch (e) { console.error("Erro na DAO", e); }
  }, [addresses]);

  useEffect(() => { fetchProposals(); }, [fetchProposals]);

  const handleVote = async (id, support) => {
    try {
      const signer = await getSigner();
      const dao = new ethers.Contract(addresses.SimpleDAO, DAO_ABI, signer);
      addToast(`Votando ${support ? 'A FAVOR' : 'CONTRA'}...`, "info");
      const tx = await dao.vote(id, support);
      await tx.wait();
      addToast("Voto computado!", "success");
      fetchProposals();
    } catch (e) { addToast("Erro: " + (e.reason || e.message), "error"); }
  };

  const handleExecute = async (id) => {
    try {
      const signer = await getSigner();
      const dao = new ethers.Contract(addresses.SimpleDAO, DAO_ABI, signer);
      addToast("Executando proposta...", "info");
      const tx = await dao.executeProposal(id);
      await tx.wait();
      addToast("Proposta executada!", "success");
      fetchProposals();
    } catch (e) { addToast("Erro: " + (e.reason || e.message), "error"); }
  };

  const createProposal = async () => {
    if (!newDesc) return addToast("Descrição obrigatória", "error");
    try {
      const signer = await getSigner();
      const dao = new ethers.Contract(addresses.SimpleDAO, DAO_ABI, signer);
      const target = newTarget || zeroAddr;
      addToast("Criando proposta...", "info");
      const tx = await dao.createProposal(target, 0, "0x", newDesc);
      await tx.wait();
      addToast("Proposta criada!", "success");
      setNewDesc(""); setNewTarget("");
      fetchProposals();
    } catch (e) { addToast("Erro: " + (e.reason || e.message), "error"); }
  };

  const pct = (p) => {
    const total = Number(BigInt(p.forVotes) + BigInt(p.againstVotes));
    if (!total) return 0;
    return Math.round(Number(BigInt(p.forVotes) * 100n / BigInt(total)));
  };

  return (
    <Card title="Governança DAO" icon="🏛️" accent="#7c3aed">
      <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 28 }}>
        {proposals.map(p => (
          <div key={p.id} style={{ background: "#ffffff05", border: "1px solid #1e1e2e", borderRadius: 12, padding: "18px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div>
                <span style={{ fontSize: 10, color: "#555", marginRight: 8 }}>#{p.id}</span>
                <span style={{ fontSize: 14, color: "#c8c3e8", fontWeight: 600 }}>{p.description}</span>
              </div>
              <span style={{
                fontSize: 10, padding: "3px 10px", borderRadius: 20, fontWeight: 700, letterSpacing: "0.08em",
                background: p.executed ? "#00ff9011" : p.deadline > Date.now() ? "#7c3aed22" : "#ff6b6b11",
                color: p.executed ? "#00ff90" : p.deadline > Date.now() ? "#a78bfa" : "#ff6b6b",
                border: `1px solid ${p.executed ? "#00ff9033" : p.deadline > Date.now() ? "#7c3aed44" : "#ff6b6b33"}`
              }}>
                {p.executed ? "Executado" : p.deadline > Date.now() ? "Ativo" : "Encerrado"}
              </span>
            </div>
            <div style={{ fontSize: 11, color: "#444", marginBottom: 10 }}>
              Propositor: {p.proposer} · {timeLeft(p.deadline)}
            </div>
            <div style={{ background: "#0a0a0a", borderRadius: 6, height: 6, overflow: "hidden", marginBottom: 10 }}>
              <div style={{ width: `${pct(p)}%`, height: "100%", background: "linear-gradient(90deg, #7c3aed, #a78bfa)", borderRadius: 6, transition: "width .5s" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#666", marginBottom: 12 }}>
              <span style={{ color: "#a78bfa" }}>✓ {fmt(p.forVotes)} TRST ({pct(p)}%)</span>
              <span style={{ color: "#ff6b6b" }}>✗ {fmt(p.againstVotes)} TRST</span>
            </div>
            {!p.executed && p.deadline > Date.now() && (
              <div style={{ display: "flex", gap: 8 }}>
                <Button small variant="secondary" onClick={() => handleVote(p.id, true)}>Votar Sim</Button>
                <Button small variant="danger" onClick={() => handleVote(p.id, false)}>Votar Não</Button>
              </div>
            )}
            {!p.executed && p.deadline <= Date.now() && (
              <Button small onClick={() => handleExecute(p.id)}>Executar</Button>
            )}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid #1e2a20", paddingTop: 20 }}>
        <div style={{ fontSize: 12, color: "#7c3aed", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14, fontWeight: 700 }}>Nova Proposta</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Input label="Endereço Alvo" value={newTarget} onChange={setNewTarget} placeholder="0x… (opcional)" />
          <Input label="Descrição" value={newDesc} onChange={setNewDesc} placeholder="Descreva a proposta…" />
          <Button onClick={createProposal}>Criar Proposta</Button>
        </div>
      </div>
    </Card>
  );
}

export default DAOPanel;