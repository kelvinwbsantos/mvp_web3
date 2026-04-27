const { time, loadFixture } = require("@nomicfoundation/hardhat-toolbox/network-helpers");
const { expect } = require("chai");

describe("MVP Protocol Contracts", function () {
  async function deployProtocolFixture() {
    const [owner, user, voter] = await ethers.getSigners();

    const Token = await ethers.getContractFactory("MVPToken");
    const initialSupply = ethers.parseUnits("1000000", 18);
    const token = await Token.deploy(initialSupply);

    const NFT = await ethers.getContractFactory("DocumentNFT");
    const nft = await NFT.deploy();

    const rewardRate = ethers.parseUnits("1", 16);
    const initialEthUsd = 2000n * 10n ** 8n;
    // Use Chainlink Price Feed address for Sepolia
    const priceFeedAddress = "0x694AA1769357215DE4FAC081bf1f309aDC325306";

    const Staking = await ethers.getContractFactory("StakingRewards");
    const staking = await Staking.deploy(
      await token.getAddress(),
      rewardRate,
      priceFeedAddress,
      ethers.parseUnits("2000", 18)
    );

    const quorum = ethers.parseUnits("100", 18);
    const votingPeriod = 3600n;
    const DAO = await ethers.getContractFactory("SimpleDAO");
    const dao = await DAO.deploy(await token.getAddress(), quorum, votingPeriod);

    const minStakeToRegister = ethers.parseUnits("100", 18);
    const Registry = await ethers.getContractFactory("DocumentRegistry");
    const registry = await Registry.deploy(
      await staking.getAddress(),
      await nft.getAddress(),
      minStakeToRegister
    );
    await nft.setAuthorizedMinter(await registry.getAddress(), true);

    await token.mint(user.address, ethers.parseUnits("1000", 18));
    await token.mint(voter.address, ethers.parseUnits("200", 18));

    return { owner, user, voter, token, nft, staking, dao, registry, votingPeriod };
  }

  it("mints document NFT only by owner", async function () {
    const { owner, user, nft } = await loadFixture(deployProtocolFixture);

    await expect(nft.connect(user).mintDocument(user.address, "ipfs://doc-1")).to.be.reverted;
    await expect(nft.connect(owner).mintDocument(user.address, "ipfs://doc-1")).not.to.be.reverted;
    expect(await nft.ownerOf(1)).to.equal(user.address);
  });

  it("requires minimum stake to register a document", async function () {
    const { user, token, staking, registry } = await loadFixture(deployProtocolFixture);

    const hash = ethers.keccak256(ethers.toUtf8Bytes("documento-sem-stake"));
    await expect(
      registry.connect(user).registerDocument(hash, "0x1234", "ipfs://doc-sem-stake")
    ).to.be.revertedWith("insufficient stake to register");

    const stakeAmount = ethers.parseUnits("100", 18);
    await token.connect(user).approve(await staking.getAddress(), stakeAmount);
    await staking.connect(user).stake(stakeAmount);

    await expect(
      registry.connect(user).registerDocument(hash, "0x1234", "ipfs://doc-com-stake")
    ).not.to.be.reverted;
  });

  it("allows staking and claiming rewards", async function () {
    const { owner, user, token, staking } = await loadFixture(deployProtocolFixture);

    const rewardFund = ethers.parseUnits("5000", 18);
    await token.approve(await staking.getAddress(), rewardFund);
    await staking.connect(owner).fundRewards(rewardFund);

    const stakeAmount = ethers.parseUnits("100", 18);
    await token.connect(user).approve(await staking.getAddress(), stakeAmount);
    await staking.connect(user).stake(stakeAmount);

    await time.increase(3600);

    const before = await token.balanceOf(user.address);
    await staking.connect(user).getReward();
    const after = await token.balanceOf(user.address);

    expect(after).to.be.gt(before);
  });

  it("creates, votes and executes a simple proposal", async function () {
    const { owner, voter, dao, votingPeriod } = await loadFixture(deployProtocolFixture);

    await dao.connect(owner).createProposal(
      ethers.ZeroAddress,
      0,
      "0x",
      "Proposal de teste"
    );

    await dao.connect(voter).vote(1, true);
    await time.increase(Number(votingPeriod) + 1);

    await expect(dao.executeProposal(1)).not.to.be.reverted;
    const proposal = await dao.proposals(1);
    expect(proposal.executed).to.equal(true);
  });

  it("has oracle integration configured", async function () {
    const { staking } = await loadFixture(deployProtocolFixture);

    // Test that the oracle address is set correctly
    const oracleAddress = "0x694AA1769357215DE4FAC081bf1f309aDC325306";
    // Note: In local tests we can't call real Chainlink oracle
    // This test verifies the integration is properly configured
    expect(await staking.priceFeed()).to.equal(oracleAddress);
  });
});
