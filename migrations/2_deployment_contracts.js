const RosalineToken = artifacts.require("RosalineToken");

module.exports = function(deployer) {
  const initialOwner = "0x50654113506BF29e124d0272C083FB348C46966F";
  const uri = "https://example.com/api/token/{id}.json";
  deployer.deploy(RosalineToken, uri, initialOwner);
};