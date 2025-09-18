import { deployContract } from './deployContract.js';

async function main() {
  const contracts = ['TestContract']

  for (const contract of contracts) { await deployContract(contract); }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
