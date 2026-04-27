// ─── ABIs ───────────────────────────────────────────────────────────
export const ERC20_ABI = [
  "function balanceOf(address) view returns (uint256)",
  "function totalSupply() view returns (uint256)",
  "function approve(address,uint256) returns (bool)",
  "function allowance(address,address) view returns (uint256)",
  "function mint(address,uint256)",
];

export const STAKING_ABI = [
  "function stake(uint256)",
  "function withdraw(uint256)",
  "function getReward()",
  "function exit()",
  "function earned(address) view returns (uint256)",
  "function stakedBalance(address) view returns (uint256)",
  "function totalStaked() view returns (uint256)",
  "function rewardRatePerSecond() view returns (uint256)",
  "function fundRewards(uint256)",
];

export const DAO_ABI = [
  "function proposalCount() view returns (uint256)",
  "function quorum() view returns (uint256)",
  "function votingPeriod() view returns (uint256)",
  "function proposals(uint256) view returns (address,address,uint256,bytes,string,uint256,uint256,uint256,bool)",
  "function hasVoted(uint256,address) view returns (bool)",
  "function createProposal(address,uint256,bytes,string) returns (uint256)",
  "function vote(uint256,bool)",
  "function executeProposal(uint256)",
];

export const REGISTRY_ABI = [
  "function registerDocument(bytes32,bytes,string) returns (uint256)",
  "function verifyDocument(bytes32) view returns (tuple(bytes32,address,uint256,uint256,bytes,bool))",
  "function minStakeToRegister() view returns (uint256)",
  "function documents(bytes32) view returns (bytes32,address,uint256,uint256,bytes,bool)",
];

export const NFT_ABI = [
  "function balanceOf(address) view returns (uint256)",
  "function tokenURI(uint256) view returns (string)",
];

// ─── Addresses ──────────────────────────────────────────────────────
export const ADDRESSES = {
  MVPToken: "0x407ef893BFC3a9304855c6d6a91A17eC6A9511f0",
  StakingRewards: "0x80A4c4D1A182B2d819281565CA4899c1389Fa368",
  SimpleDAO: "0xa33B9A053Be6dB1bA0Fb5C13B9789C5DD2AfBD8a",
  DocumentRegistry: "0xbf5D61781408051c3446960f957832D24D349923",
  DocumentNFT: "0x0000000000000000000000000000000000000005",
};