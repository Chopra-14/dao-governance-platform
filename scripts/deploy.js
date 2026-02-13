const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Deploying contracts with:", deployer.address);

  // ---------------- Deploy Governance Token ----------------
  const Token = await hre.ethers.getContractFactory("GovernanceToken");
  const token = await Token.deploy();
  await token.waitForDeployment();

  const tokenAddress = await token.getAddress();
  console.log("GovernanceToken deployed to:", tokenAddress);

  // ---------------- Deploy Governor ----------------
  const Governor = await hre.ethers.getContractFactory("MyGovernor");
  const governor = await Governor.deploy(tokenAddress);
  await governor.waitForDeployment();

  const governorAddress = await governor.getAddress();
  console.log("MyGovernor deployed to:", governorAddress);

  console.log("\nAdd these to your .env file:");
  console.log("NEXT_PUBLIC_TOKEN_ADDRESS=", tokenAddress);
  console.log("NEXT_PUBLIC_GOVERNOR_ADDRESS=", governorAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
