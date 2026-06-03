const { Web3 } = require('web3');
const RosalineToken = require('./build/contracts/RosalineToken.json');

const web3 = new Web3('http://127.0.0.1:7545'); // Connect to Ganache
const contractAddress = '0xe9d3f60CB3627023a0DA7d11152E9E196b4597F6';
const account = '0xb909E01cdcCF3592CF0d8fFfA9Fa74F3A81d9Aa9';
const privateKey = '0xfd8881544a013a02cea3f36df686fb48b4524ba198d1944e8da7daff74d09aec';

const RosalineTokenNFT = new web3.eth.Contract(RosalineToken.abi, contractAddress);

async function mintToken(tokenHash) {
    const tx = RosalineTokenNFT.methods.newAsset(account, 2, 1, tokenHash);

    const gas = await tx.estimateGas({ from: account });
    const gasPrice = await web3.eth.getGasPrice();
    const data = tx.encodeABI();
    const nonce = await web3.eth.getTransactionCount(account);

    const signedTx = await web3.eth.accounts.signTransaction({
        to: contractAddress,
        data,
        gas,
        gasPrice,
        nonce,
        //chainId: await web3.eth.net.getId()
        fetchChainIdFromNetworkId: true
    }, privateKey);

    const receipt = await web3.eth.sendSignedTransaction(signedTx.rawTransaction);
    console.log('Transaction receipt:', receipt);
}

mintToken('0x9db6cb524c3e6562898c82e5d99d84c3066057e346a57861cec1bccab92c91b0');
