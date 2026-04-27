import { ethers } from "ethers";

// ─── Ethers Helpers ──────────────────────────────────────────────────
export const getProvider = () => {
  if (!window.ethereum) throw new Error("No wallet");
  return ethers.BrowserProvider ? new ethers.BrowserProvider(window.ethereum) : new ethers.providers.Web3Provider(window.ethereum);
};

export const getSigner = async () => {
  const provider = getProvider();
  return provider.getSigner();
};

export const parseU = (val, dec = 18) => ethers.parseUnits ? ethers.parseUnits(val.toString(), dec) : ethers.utils.parseUnits(val.toString(), dec);
export const zeroAddr = ethers.ZeroAddress || ethers.constants.AddressZero;

// ─── Formatting Helpers ──────────────────────────────────────────────
export const fmt = (n, decimals = 18) => {
  if (!n || n === "0") return "0";
  try {
    const val = Number(BigInt(n.toString()) * 10000n / BigInt(10 ** decimals)) / 10000;
    return val.toLocaleString("pt-BR", { maximumFractionDigits: 4 });
  } catch { return "0"; }
};

export const short = (addr) => addr ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : "";

// ─── Time Helpers ───────────────────────────────────────────────────
export const timeLeft = (deadline) => {
  const diff = deadline - Date.now();
  if (diff <= 0) return "Encerrado";
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  return `${h}h ${m}m restantes`;
};