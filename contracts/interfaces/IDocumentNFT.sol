// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

interface IDocumentNFT {
    function mintDocument(address to, string calldata tokenURI_) external returns (uint256 tokenId);
}
