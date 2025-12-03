require("dotenv").config(); // Ensure this is at the top
// ADD THIS LINE TO DEBUG:
console.log("Key Check:", process.env.PRIVATE_KEY ? "Loaded Successfully" : "NOT FOUND");

require("@nomiclabs/hardhat-waffle");
// ... rest of your code

/**
 * @type import('hardhat/config').HardhatUserConfig
 */
require("@nomiclabs/hardhat-waffle");
require("@nomiclabs/hardhat-ethers");
require("dotenv").config();

module.exports = {
  solidity: "0.8.17",
  networks: {
    coreTestnet: {
      url: "https://rpc.test2.btcs.network",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
      chainId: 1114,
    },
  },
  paths: {
    artifacts: "./artifacts",
    cache: "./cache",
    sources: "./contracts",
    tests: "./test",
  },
};
