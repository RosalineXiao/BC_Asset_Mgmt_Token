// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract RosalineToken is ERC1155, Ownable {

    uint256 public constant coins = 0;
    uint256 public constant asset = 1;

    mapping(uint256 => string) private _tokenHashes;

    constructor(string memory uri,address initialOwner) ERC1155(uri) {
        transferOwnership(initialOwner);
    }

    function setURI(string memory newuri) public onlyOwner {
        _setURI(newuri);
    }

    function newAsset(address to, uint256 tokenId, uint256 number, string memory tokenHash) public{
        //uint256 tokenId = nextTokenId;
        _mint(to, tokenId, number, "");
        _setTokenHash(tokenId, tokenHash);
        //nextTokenId++;
        
    }

    // Function to set the hash for a token ID
    function _setTokenHash(uint256 id, string memory tokenHash) internal {
        _tokenHashes[id] = tokenHash;
    }

    // Function to get the hash of a token ID
    function tokenHash(uint256 id) public view returns (string memory) {
        return _tokenHashes[id];
    }
}

// contract RosalineToken is ERC1155, Ownable {
//     constructor(string memory uri, address initialOwner) ERC1155(uri){
//         require(initialOwner != address(0), "Initial owner cannot be zero address");
//         transferOwnership(initialOwner);
//     }

//     function mint(address account, uint256 id, uint256 amount, bytes memory data) public onlyOwner {
//         _mint(account, id, amount, data);
//     }

//     function mintBatch(address to, uint256[] memory ids, uint256[] memory amounts, bytes memory data) public onlyOwner {
//         _mintBatch(to, ids, amounts, data);
//     }
// }