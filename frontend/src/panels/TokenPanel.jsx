import { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import Card from "../components/Card.jsx";
import Stat from "../components/Stat.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import { ERC20_ABI } from "../utils/constants.js";
import { getProvider, getSigner, parseU, fmt } from "../utils/helpers.js";

function TokenPanel({ account, addToast, addresses }) {
  const [balance, setBalance] = useState("0");
  const [supply, setSupply] = useState("0");
  const [toAddr, setToAddr] = useState("");
  const [mintAmt, setMintAmt] = useState("");

  const fetchBal = useCallback(async () => {
    if (!account || !window.ethereum) return;
    try {
      const provider = getProvider();
      const token = new ethers.Contract(addresses.MVPToken, ERC20_ABI, provider);
      setBalance((await token.balanceOf(account)).toString());
      setSupply((await token.totalSupply()).toString());
    } catch (e) { console.error("Erro token", e); }
  }, [account, addresses]);

  useEffect(() => { fetchBal(); }, [fetchBal]);

  const handleMint = async () => {
    if (!toAddr || !mintAmt) return addToast("Preencha todos os campos", "error");
    try {
      const signer = await getSigner();
      const token = new ethers.Contract(addresses.MVPToken, ERC20_ABI, signer);
      addToast("Mintando tokens...", "info");
      const tx = await token.mint(toAddr, parseU(mintAmt, 18));
      await tx.wait();
      addToast("Mint realizado!", "success");
      setToAddr(""); setMintAmt("");
      fetchBal();
    } catch (e) { addToast("Erro: " + (e.reason || e.message), "error"); }
  };

  return (
    <Card title="TRST Token" icon="🪙" accent="#38bdf8">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 24 }}>
        <Stat label="Seu Saldo" value={`${fmt(balance)} TRST`} />
        <Stat label="Supply Total" value={`${fmt(supply)} TRST`} />
      </div>
      <div style={{ borderTop: "1px solid #0e2030", paddingTop: 20 }}>
        <div style={{ fontSize: 12, color: "#38bdf8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14, fontWeight: 700 }}>Mint (apenas Owner)</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <Input label="Endereço de Destino" value={toAddr} onChange={setToAddr} placeholder="0x…" />
          <Input label="Quantidade" value={mintAmt} onChange={setMintAmt} placeholder="1000" type="number" />
          <Button onClick={handleMint}>Mint TRST</Button>
        </div>
      </div>
    </Card>
  );
}

export default TokenPanel;