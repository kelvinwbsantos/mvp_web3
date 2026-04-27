// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract DocumentNFT is ERC721URIStorage, Ownable {
    uint256 private _nextTokenId = 1;
    mapping(address => bool) public authorizedMinters;

    event AuthorizedMinterUpdated(address indexed minter, bool allowed);

    constructor() ERC721("Signed Document Proof", "SDP") Ownable(msg.sender) {}

    function setAuthorizedMinter(address minter, bool allowed) external onlyOwner {
        authorizedMinters[minter] = allowed;
        emit AuthorizedMinterUpdated(minter, allowed);
    }

    function mintDocument(address to, string calldata tokenURI_) external returns (uint256 tokenId) {
        require(msg.sender == owner() || authorizedMinters[msg.sender], "not authorized to mint");

        tokenId = _nextTokenId;
        _nextTokenId += 1;

        _safeMint(to, tokenId);
        _setTokenURI(tokenId, tokenURI_);
    }
}
