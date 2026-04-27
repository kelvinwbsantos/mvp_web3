// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import "./interfaces/IPriceFeed.sol";

contract StakingRewards is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    IERC20 public immutable stakingToken;
    IPriceFeed public priceFeed;

    uint256 public rewardRatePerSecond;
    uint256 public baseRewardRatePerSecond;
    uint256 public referencePriceUsd;
    uint256 public lastUpdateTime;
    uint256 public rewardPerTokenStored;

    uint256 public totalStaked;
    mapping(address => uint256) public stakedBalance;

    mapping(address => uint256) public userRewardPerTokenPaid;
    mapping(address => uint256) public rewards;

    event Staked(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);
    event RewardPaid(address indexed user, uint256 reward);
    event RewardRateUpdated(uint256 newRate);
    event OracleConfigured(address indexed priceFeed, uint256 referencePriceUsd, uint256 baseRewardRatePerSecond);
    event RewardRateUpdatedFromOracle(uint256 oraclePrice, uint256 newRate);

    constructor(
        address _stakingToken,
        uint256 _rewardRatePerSecond,
        address _priceFeed,
        uint256 _referencePriceUsd
    ) Ownable(msg.sender) {
        require(_stakingToken != address(0), "invalid token");
        require(_referencePriceUsd > 0, "invalid reference price");
        stakingToken = IERC20(_stakingToken);
        rewardRatePerSecond = _rewardRatePerSecond;
        baseRewardRatePerSecond = _rewardRatePerSecond;
        referencePriceUsd = _referencePriceUsd;
        priceFeed = IPriceFeed(_priceFeed);
        lastUpdateTime = block.timestamp;
    }

    modifier updateReward(address account) {
        rewardPerTokenStored = rewardPerToken();
        lastUpdateTime = block.timestamp;
        if (account != address(0)) {
            rewards[account] = earned(account);
            userRewardPerTokenPaid[account] = rewardPerTokenStored;
        }
        _;
    }

    function rewardPerToken() public view returns (uint256) {
        if (totalStaked == 0) {
            return rewardPerTokenStored;
        }

        uint256 elapsed = block.timestamp - lastUpdateTime;
        return rewardPerTokenStored + ((elapsed * rewardRatePerSecond * 1e18) / totalStaked);
    }

    function earned(address account) public view returns (uint256) {
        return ((stakedBalance[account] * (rewardPerToken() - userRewardPerTokenPaid[account])) / 1e18) + rewards[account];
    }

    function setRewardRate(uint256 newRate) external onlyOwner updateReward(address(0)) {
        rewardRatePerSecond = newRate;
        baseRewardRatePerSecond = newRate;
        emit RewardRateUpdated(newRate);
    }

    function setOracleConfig(
        address newPriceFeed,
        uint256 newReferencePriceUsd,
        uint256 newBaseRewardRatePerSecond
    ) external onlyOwner updateReward(address(0)) {
        require(newReferencePriceUsd > 0, "invalid reference price");
        require(newBaseRewardRatePerSecond > 0, "invalid base rate");

        priceFeed = IPriceFeed(newPriceFeed);
        referencePriceUsd = newReferencePriceUsd;
        baseRewardRatePerSecond = newBaseRewardRatePerSecond;
        rewardRatePerSecond = newBaseRewardRatePerSecond;

        emit OracleConfigured(newPriceFeed, newReferencePriceUsd, newBaseRewardRatePerSecond);
    }

    function updateRewardRateFromOracle() external onlyOwner updateReward(address(0)) {
        require(address(priceFeed) != address(0), "oracle not configured");

        (, int256 answer, , , ) = priceFeed.latestRoundData();
        require(answer > 0, "invalid oracle answer");

        uint8 oracleDecimals = priceFeed.decimals();
        uint256 oraclePrice = uint256(answer);
        uint256 normalizedPrice = oraclePrice;

        if (oracleDecimals < 18) {
            normalizedPrice = oraclePrice * (10 ** (18 - oracleDecimals));
        } else if (oracleDecimals > 18) {
            normalizedPrice = oraclePrice / (10 ** (oracleDecimals - 18));
        }

        uint256 newRate = (baseRewardRatePerSecond * normalizedPrice) / referencePriceUsd;
        require(newRate > 0, "computed rate is zero");

        rewardRatePerSecond = newRate;
        emit RewardRateUpdatedFromOracle(oraclePrice, newRate);
    }

    function stake(uint256 amount) external nonReentrant updateReward(msg.sender) {
        require(amount > 0, "amount must be > 0");

        totalStaked += amount;
        stakedBalance[msg.sender] += amount;

        stakingToken.safeTransferFrom(msg.sender, address(this), amount);
        emit Staked(msg.sender, amount);
    }

    function withdraw(uint256 amount) public nonReentrant updateReward(msg.sender) {
        require(amount > 0, "amount must be > 0");
        require(stakedBalance[msg.sender] >= amount, "insufficient stake");

        totalStaked -= amount;
        stakedBalance[msg.sender] -= amount;

        stakingToken.safeTransfer(msg.sender, amount);
        emit Withdrawn(msg.sender, amount);
    }

    function getReward() public nonReentrant updateReward(msg.sender) {
        uint256 reward = rewards[msg.sender];
        require(reward > 0, "no rewards");

        rewards[msg.sender] = 0;
        stakingToken.safeTransfer(msg.sender, reward);
        emit RewardPaid(msg.sender, reward);
    }

    function exit() external {
        withdraw(stakedBalance[msg.sender]);
        getReward();
    }

    function fundRewards(uint256 amount) external onlyOwner {
        require(amount > 0, "amount must be > 0");
        stakingToken.safeTransferFrom(msg.sender, address(this), amount);
    }
}
