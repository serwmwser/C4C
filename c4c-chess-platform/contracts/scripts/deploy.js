const hre = require("hardhat");

async function main() {
  // C4C Token Address on BSC
  const c4cTokenAddress = "0xaac20575371de01b4d10c4e7566d5453d72d56e7";
  
  console.log("Deploying C4CChessGame contract...");
  console.log("C4C Token Address:", c4cTokenAddress);

  const C4CChessGame = await hre.ethers.getContractFactory("C4CChessGame");
  const c4cChessGame = await C4CChessGame.deploy(c4cTokenAddress);

  await c4cChessGame.waitForDeployment();

  const deployedAddress = await c4cChessGame.getAddress();
  
  console.log("C4CChessGame deployed to:", deployedAddress);
  console.log("\n=== Contract Information ===");
  console.log("Network:", hre.network.name);
  console.log("Chain ID:", hre.network.config.chainId);
  console.log("\n=== Next Steps ===");
  console.log("1. Verify contract on BSCScan:");
  console.log(`   npx hardhat verify --network ${hre.network.name} ${deployedAddress} ${c4cTokenAddress}`);
  console.log("\n2. Update frontend configuration with the new contract address");
  console.log("\n3. Contract Owner:", (await hre.ethers.getSigners())[0].address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
