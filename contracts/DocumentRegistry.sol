// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./interfaces/IStakingRewards.sol";
import "./interfaces/IDocumentNFT.sol";

contract DocumentRegistry is Ownable {
    struct DocumentRecord {
        bytes32 hash;
        address signer;
        uint256 timestamp;
        uint256 tokenId;
        bytes signature;
        bool exists;
    }

    IStakingRewards public stakingContract;
    IDocumentNFT public documentNft;
    uint256 public minStakeToRegister;

    mapping(bytes32 => DocumentRecord) public documents;

    event DocumentRegistered(
        bytes32 indexed documentHash,
        address indexed signer,
        uint256 indexed tokenId,
        uint256 timestamp
    );
    event MinStakeUpdated(uint256 oldValue, uint256 newValue);
    event RegistryDependenciesUpdated(address stakingContract, address documentNft);

    constructor(address _stakingContract, address _documentNft, uint256 _minStakeToRegister) Ownable(msg.sender) {
        require(_stakingContract != address(0), "invalid staking address");
        require(_documentNft != address(0), "invalid nft address");

        stakingContract = IStakingRewards(_stakingContract);
        documentNft = IDocumentNFT(_documentNft);
        minStakeToRegister = _minStakeToRegister;
    }

    function setMinStakeToRegister(uint256 newMinStake) external onlyOwner {
        uint256 oldValue = minStakeToRegister;
        minStakeToRegister = newMinStake;
        emit MinStakeUpdated(oldValue, newMinStake);
    }

    function setDependencies(address newStakingContract, address newDocumentNft) external onlyOwner {
        require(newStakingContract != address(0), "invalid staking address");
        require(newDocumentNft != address(0), "invalid nft address");

        stakingContract = IStakingRewards(newStakingContract);
        documentNft = IDocumentNFT(newDocumentNft);
        emit RegistryDependenciesUpdated(newStakingContract, newDocumentNft);
    }

    function registerDocument(
        bytes32 documentHash,
        bytes calldata signature,
        string calldata tokenURI_
    ) external returns (uint256 tokenId) {
        require(documentHash != bytes32(0), "invalid hash");
        require(!documents[documentHash].exists, "document already registered");
        require(stakingContract.stakedBalance(msg.sender) >= minStakeToRegister, "insufficient stake to register");

        tokenId = documentNft.mintDocument(msg.sender, tokenURI_);
        documents[documentHash] = DocumentRecord({
            hash: documentHash,
            signer: msg.sender,
            timestamp: block.timestamp,
            tokenId: tokenId,
            signature: signature,
            exists: true
        });

        emit DocumentRegistered(documentHash, msg.sender, tokenId, block.timestamp);
    }

    function verifyDocument(bytes32 documentHash) external view returns (DocumentRecord memory) {
        require(documents[documentHash].exists, "document not found");
        return documents[documentHash];
    }
}
