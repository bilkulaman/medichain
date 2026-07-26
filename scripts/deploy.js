const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const MedicalRecords = await hre.ethers.getContractFactory("MedicalRecords");
  const contract = await MedicalRecords.deploy();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("MedicalRecords deployed to:", address);
  console.log("Set NEXT_PUBLIC_CONTRACT_ADDRESS =", address);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
