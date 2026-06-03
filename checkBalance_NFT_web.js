const  Web3  = require('web3');
const RosalineToken = require('./build/contracts/RosalineToken.json');

const web3 = new Web3('http://127.0.0.1:7545'); // Connect to Ganache
const contractAddress = '0xe9d3f60CB3627023a0DA7d11152E9E196b4597F6';
const account = '0xb909E01cdcCF3592CF0d8fFfA9Fa74F3A81d9Aa9';

const RosalineTokenNFT = new web3.eth.Contract(RosalineToken.abi, contractAddress);

async function checkBalance(tokenId) {
    try {
        const balance = await RosalineTokenNFT.methods.balanceOf(account, tokenId).call();
        console.log(`Balance of token ID ${tokenId}: ${balance}`);
        document.getElementById('balanceResult').textContent = `Balance of token ID ${tokenId}: ${balance}`;
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}

async function checkTokenHash(tokenId) {
    try {
        // Get the hash for the token
        const hash = await RosalineTokenNFT.methods.tokenHash(tokenId).call();
        console.log(`Hash for token ID ${tokenId}: ${hash}`);
        document.getElementById('tokenHashResult').textContent = `Hash of token ID ${tokenId}: ${hash}`;
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
}



// Call the function to check the balance of token ID 1
//checkBalance(1);
// Call the function to check the hash of token ID 1
//checkTokenHash(1);