import { deployTokens } from './deployTokens.js';

async function main() {
  const nativeToken = 'POL';
  const tokenData = [
    ['USD Coin', 'USDC', 6],
    ['Tether USD', 'USDT', 6],
    ['Dai Stablecoin', 'DAI', 18],
    ['Wrapped Ether', 'WETH', 18],
    ['ChainLink Token', 'LINK', 18]
  ];

  await deployTokens(nativeToken, tokenData);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
