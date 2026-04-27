const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

const DECIMALS = 18n;
const INITIAL_SUPPLY = 1_000_000n * 10n ** DECIMALS;
const REWARD_RATE = 10_000_000_000_000n;
const REFERENCE_ETH_USD = 2_000n * 10n ** 8n;
const QUORUM = 100_000n * 10n ** DECIMALS;
const VOTING_PERIOD = 3n * 24n * 60n * 60n;
const MIN_STAKE_TO_REGISTER = 100n * 10n ** DECIMALS;

module.exports = buildModule("ProtocolModule", (m) => {
  const initialSupply = m.getParameter("initialSupply", INITIAL_SUPPLY);
  const rewardRate = m.getParameter("rewardRate", REWARD_RATE);
  const priceFeed = m.getParameter("priceFeed", "0x694AA1769357215DE4FAC081bf1f309aDC325306");
  const referenceEthUsd = m.getParameter("referenceEthUsd", REFERENCE_ETH_USD);
  const quorum = m.getParameter("quorum", QUORUM);
  const votingPeriod = m.getParameter("votingPeriod", VOTING_PERIOD);
  const minStakeToRegister = m.getParameter("minStakeToRegister", MIN_STAKE_TO_REGISTER);

  const token = m.contract("MVPToken", [initialSupply]);
  const documentNft = m.contract("DocumentNFT", []);
  const staking = m.contract("StakingRewards", [token, rewardRate, priceFeed, referenceEthUsd]);
  const documentRegistry = m.contract("DocumentRegistry", [staking, documentNft, minStakeToRegister]);
  const dao = m.contract("SimpleDAO", [token, quorum, votingPeriod]);
  m.call(documentNft, "setAuthorizedMinter", [documentRegistry, true]);

  return { token, documentNft, staking, documentRegistry, dao };
});
