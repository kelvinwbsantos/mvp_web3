import { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import Card from "../components/Card.jsx";
import Stat from "../components/Stat.jsx";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import { STAKING_ABI, ERC20_ABI } from "../utils/constants.js";
import { getProvider, getSigner, parseU, fmt } from "../utils/helpers.js";

function StakingPanel({ account, addToast, addresses }) {
  const [amount, setAmount] = useState("");
  const [staked, setStaked] = useState("0");
  const [earned, setEarned] = useState("0");
  const [total, setTotal] = useState("0");
  const [rate, setRate] = useState("0");
  const [tab, setTab] = useState("stake");

  const fetchStats = useCallback(async () => {
    if (!account || !window.ethereum) return;
    try {
      const provider = getProvider();
      const staking = new ethers.Contract(addresses.StakingRewards, STAKING_ABI, provider);
      setStaked((await staking.stakedBalance(account)).toString());
      setEarned((await staking.earned(account)).toString());
      setTotal((await staking.totalStaked()).toString());
      setRate((await staking.rewardRatePerSecond()).toString());
    } catch (e) { console.error("Erro no staking", e); }
  }, [account, addresses]);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 15000);
    return () => clearInterval(interval);
  }, [fetchStats]);

  const handleAction = async (action) => {
    if (!amount) return addToast("Informe uma quantidade", "error");
    try {
      const signer = await getSigner();
      const staking = new ethers.Contract(addresses.StakingRewards, STAKING_ABI, signer);
      const parsedAmount = parseU(amount, 18);

      if (action === "stake") {
        const token = new ethers.Contract(addresses.MVPToken, ERC20_ABI, signer);
        addToast("Aprovando TRST...", "info");
        const txApprove = await token.approve(addresses.StakingRewards, parsedAmount);
        await txApprove.wait();
        addToast("Realizando Stake...", "info");
        const tx = await staking.stake(parsedAmount);
        await tx.wait();
      } else {
        addToast("Retirando Stake...", "info");
        const tx = await staking.withdraw(parsedAmount);
        await tx.wait();
      }
      addToast("Sucesso!", "success");
      setAmount("");
      fetchStats();
    } catch (e) { addToast("Erro: " + (e.reason || e.message), "error"); }
  };

  const claimRewards = async () => {
    try {
      const signer = await getSigner();
      const staking = new ethers.Contract(addresses.StakingRewards, STAKING_ABI, signer);
      addToast("Resgatando recompensas...", "info");
      const tx = await staking.getReward();
      await tx.wait();
      addToast("Resgatado com sucesso!", "success");
      fetchStats();
    } catch (e) { addToast("Erro: " + (e.reason || e.message), "error"); }
  };

  const handleExit = async () => {
    try {
      const signer = await getSigner();
      const staking = new ethers.Contract(addresses.StakingRewards, STAKING_ABI, signer);
      addToast("Retirando tudo e resgatando...", "info");
      const tx = await staking.exit();
      await tx.wait();
      addToast("Exit concluído!", "success");
      fetchStats();
    } catch (e) { addToast("Erro: " + (e.reason || e.message), "error"); }
  };

  return (
    <Card title="Staking de TRST" icon="⚡" accent="#00ff90">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12, marginBottom: 24 }}>
        <Stat label="Seu Stake" value={`${fmt(staked)} TRST`} />
        <Stat label="Recompensas" value={`${fmt(earned)} TRST`} sub="acumuladas" />
        <Stat label="Total em Stake" value={`${fmt(total)} TRST`} />
        <Stat label="Taxa/s" value={`${fmt(rate, 18)} TRST`} sub="por segundo" />
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        {["stake", "withdraw"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: "7px 16px", borderRadius: 6, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", cursor: "pointer",
            border: tab === t ? "1px solid #00ff9055" : "1px solid transparent", background: tab === t ? "#00ff9011" : "transparent",
            color: tab === t ? "#00ff90" : "#555", fontFamily: "inherit"
          }}>{t}</button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Input label="Quantidade (TRST)" value={amount} onChange={setAmount} placeholder="0.0" type="number" />
        <div style={{ display: "flex", gap: 10 }}>
          <Button onClick={() => handleAction(tab)} disabled={!amount}>{tab === "stake" ? "Fazer Stake" : "Retirar"}</Button>
          <Button variant="secondary" onClick={claimRewards}>Resgatar Rewards</Button>
          <Button variant="danger" onClick={handleExit}>Exit</Button>
        </div>
      </div>
    </Card>
  );
}

export default StakingPanel;