import hre from 'hardhat';

const { ethers } = hre;

export async function deployContract(contractName) {
  const [deployer] = await ethers.getSigners();

  console.log(`${contractName} deployer:`, deployer.address);

  const factory = await ethers.getContractFactory('TestContract');
  const contract = await factory.deploy();
  await contract.waitForDeployment();

  console.log(`${contractName} deployed to:`, await contract.getAddress());
}
