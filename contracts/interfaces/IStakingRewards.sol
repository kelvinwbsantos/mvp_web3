// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

interface IStakingRewards {
    function stakedBalance(address account) external view returns (uint256);
}
