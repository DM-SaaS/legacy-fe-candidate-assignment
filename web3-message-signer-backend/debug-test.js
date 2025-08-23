const { ethers } = require('ethers');

async function debugSignatureVerification() {
  const wallet = ethers.Wallet.createRandom();
  
  const message = 'Hello, Web3 World!';
  const signature = await wallet.signMessage(message);
  
  try {
    const verifiedAddress = ethers.verifyMessage(message, signature);
  } catch (error) {
  }
  
  const wrongMessage = 'Different message';
  try {
    const verifiedAddress = ethers.verifyMessage(wrongMessage, signature);
  } catch (error) {
  }
  
  const invalidSignature = '0x' + 'a'.repeat(130);
  try {
    const verifiedAddress = ethers.verifyMessage(message, invalidSignature);
  } catch (error) {
  }
}

debugSignatureVerification().catch(console.error); 