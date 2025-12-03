const hre = require("hardhat");

async function main() {
  const Voting = await hre.ethers.getContractFactory("DecentralizedVoting");

  // Deploy the contract
  const voting = await Voting.deploy("School Election 2024");

  // 🔴 CHANGE 1: Use .deployed() instead of .waitForDeployment()
  await voting.deployed();

  // 🔴 CHANGE 2: Use .address instead of .target
  console.log("Contract deployed to:", voting.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});