import { network } from 'hardhat';

const { ethers } = await network.connect();

export async function deployTokens(nativeToken, tokenData) {
  const [deployer, ...users] = await ethers.getSigners();
  const Token = await ethers.getContractFactory('MockERC20');
  const userBalances = {};
  const erc20Tokens = [];
  for (const data of tokenData) {
    erc20Tokens.push(await Token.deploy(...data));
  }
  for (const etoken of erc20Tokens) {
    await etoken.waitForDeployment();
    console.log(`${await etoken.symbol()}:`, await etoken.getAddress());
  }

  const rndMainToken = String(1 + Math.floor(Math.random() * 1e1));
  for (const user of users) {
    const tx = await deployer.sendTransaction({
      to: user.address,
      value: ethers.parseEther(rndMainToken),
    });
    await tx.wait();
    const balance = await ethers.provider.getBalance(user.address);
    userBalances[user.address] = { [nativeToken]: ethers.formatEther(balance) };
  }
  {
    const balance = await ethers.provider.getBalance(deployer.address);
    userBalances[deployer.address] = {
      [nativeToken]: ethers.formatEther(balance)
    };
  }

  const rndAmount = String(1e6 + Math.floor(Math.random() * 1e3));
  for (const etoken of erc20Tokens) {
    const dec = await etoken.decimals();
    const symbol = await etoken.symbol();
    const amount = ethers.parseUnits(rndAmount, dec);
    for (const user of users) {
      const tx = await etoken.mint(user.address, amount);
      await tx.wait();
      const balance = await etoken.balanceOf(user.address);
      userBalances[user.address][symbol] = ethers.formatUnits(balance, dec);
    }
    const tx = await etoken.mint(deployer.address, amount);
    await tx.wait();
    const balance = await etoken.balanceOf(deployer.address);
    userBalances[deployer.address][symbol] = ethers.formatUnits(balance, dec);
  }

  Object.entries(userBalances).forEach(([user, tokens], index) => {
    console.log(`${index}. ${user}:`);
    Object.entries(tokens).forEach(([token, balance]) => {
      const amount = new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 18,
      }).format(balance);
      console.log(`\t${amount} ${token}`);
    });
  });
}
