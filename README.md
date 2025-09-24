# Local-Multichain-Testnet
*__Hardhat v3__: Run multiple local Ethereum-based testnets simultaneously with ease — automated ERC-20 tokens and contract deployment and cross-device access included.*


### Notes:
- Requirements: `Hardhat v3`.
- `GNOME Terminal` may be replaced.
- All the logs are written to the `logs` directory.
- Change native token names (e.g., instead of `ETH`, use `qETH`) when adding chains to avoid triggering scam warnings in wallets.
- Chain names, IDs, and URLs, token symbols and addresses, contract addresses will be outputted to the main window of your terminal. Account private keys will be outputted to the respective chain tab.

## Package Upgrade
Install:
```
npm install -g npm-check-updates
```

Preview what's available:
```
ncu
```

To upgrade (keep `Hardhat v3`):
```
ncu -u
npm install
```
