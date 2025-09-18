# Local-Multichain-Testnet
*__Hardhat v2__ + __Anvil__: Run multiple local Ethereum-based testnets simultaneously with ease — automated ERC-20 tokens and contract deployment and cross-device access included.*

## How to Use
If the default settings are OK for you, check steps 1, 3, 4, 8, and 9 and notes.

**1.** Install [`Anvil`](https://getfoundry.sh/introduction/installation).

**2.** Update `hardhat.config.js`:<br>
- Update Solidity version. E.g.:
```
solidity: "0.8.28"
```
- Add, remove, or update networks: keep `http://127.0.0.1:` (this is a localhost), use an available port and a chain ID that's not used by other networks (else, wallets may complain about it). E.g.:
```
localhost_my_network: {
  url: "http://127.0.0.1:8558",
  chainId: 1012345,
}
```

**Note:** `localhost_` is the prefix from `start_networks.sh`.

**3.** Put your contracts into the `contracts` directory.<br>
The directory contains a basic contract for ERC-20 tokens. Update or replace it if needed.

**4.** Update or add contract names in `deployContracts.js`. E.g.:
```
const contracts = ['TestContract'];
```

**Note:** Contract names are from `.sol` files.
```
contract TestContract {
```

**5.** If needed, update the ERC-20 contract name in `deployTokens.js`. E.g.:
```
const Token = await ethers.getContractFactory('MyERC20');
```

**Note:** To make sure everything is working, the current version of `deployTokens.js` mints random amount of tokens to all test accounts and sends random amount of native tokens from the deployer to all test accounts.

**6.** Add or edit chain tokens. E.g. `deployChainTokens.js`, where `Chain` (the first letter is in the upper case, the rest are in the lower case) is from `start_networks.sh` `network_configs` array:
```
network_configs["${pref}chain"]="--port 8558 --chain-id 1012345"
```

**Note:** The filename should start with `deploy` and end with `Tokens.js`.

**7.** Update the `network_configs` in `start_networks.sh`. E.g.:
```
network_configs["${pref}somechain"]="--port 8558 --chain-id 1012345"
```

**8.** If you're not using `GNOME Terminal`, update the `gnome-terminal` line to accommodate it to your terminal.

**9.** Run the `start_networks.sh` script.

### Notes:
- Requirements: `Hardhat v2` and `Anvil`.
- `GNOME Terminal` may be replaced (see step 8 above).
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

To upgrade (keep `Hardhat v2`):
```
ncu -u
npm install
```
