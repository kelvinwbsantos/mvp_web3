// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract SimpleDAO is Ownable, ReentrancyGuard {
    IERC20 public immutable governanceToken;
    uint256 public quorum;
    uint256 public votingPeriod;
    uint256 public proposalCount;

    struct Proposal {
        address proposer;
        address target;
        uint256 value;
        bytes data;
        string description;
        uint256 deadline;
        uint256 forVotes;
        uint256 againstVotes;
        bool executed;
    }

    mapping(uint256 => Proposal) public proposals;
    mapping(uint256 => mapping(address => bool)) public hasVoted;

    event ProposalCreated(uint256 indexed proposalId, address indexed proposer, uint256 deadline);
    event VoteCast(uint256 indexed proposalId, address indexed voter, bool support, uint256 weight);
    event ProposalExecuted(uint256 indexed proposalId);

    constructor(address _governanceToken, uint256 _quorum, uint256 _votingPeriod) Ownable(msg.sender) {
        require(_governanceToken != address(0), "invalid token");
        require(_votingPeriod > 0, "invalid voting period");

        governanceToken = IERC20(_governanceToken);
        quorum = _quorum;
        votingPeriod = _votingPeriod;
    }

    function createProposal(
        address target,
        uint256 value,
        bytes calldata data,
        string calldata description
    ) external returns (uint256 proposalId) {
        proposalId = ++proposalCount;
        Proposal storage p = proposals[proposalId];

        p.proposer = msg.sender;
        p.target = target;
        p.value = value;
        p.data = data;
        p.description = description;
        p.deadline = block.timestamp + votingPeriod;

        emit ProposalCreated(proposalId, msg.sender, p.deadline);
    }

    function vote(uint256 proposalId, bool support) external {
        Proposal storage p = proposals[proposalId];
        require(p.deadline != 0, "proposal not found");
        require(block.timestamp < p.deadline, "voting ended");
        require(!hasVoted[proposalId][msg.sender], "already voted");

        uint256 weight = governanceToken.balanceOf(msg.sender);
        require(weight > 0, "no voting power");

        hasVoted[proposalId][msg.sender] = true;
        if (support) {
            p.forVotes += weight;
        } else {
            p.againstVotes += weight;
        }

        emit VoteCast(proposalId, msg.sender, support, weight);
    }

    function executeProposal(uint256 proposalId) external nonReentrant {
        Proposal storage p = proposals[proposalId];
        require(p.deadline != 0, "proposal not found");
        require(block.timestamp >= p.deadline, "voting in progress");
        require(!p.executed, "already executed");
        require(p.forVotes > p.againstVotes, "proposal rejected");
        require(p.forVotes + p.againstVotes >= quorum, "quorum not met");

        p.executed = true;

        if (p.target != address(0)) {
            (bool ok, ) = p.target.call{value: p.value}(p.data);
            require(ok, "execution failed");
        }

        emit ProposalExecuted(proposalId);
    }

    function setGovernanceParams(uint256 newQuorum, uint256 newVotingPeriod) external onlyOwner {
        require(newVotingPeriod > 0, "invalid voting period");
        quorum = newQuorum;
        votingPeriod = newVotingPeriod;
    }

    receive() external payable {}
}
