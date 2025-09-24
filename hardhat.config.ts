import { configVariable, type HardhatUserConfig } from 'hardhat/config';
import hardhatToolboxMochaEthersPlugin from '@nomicfoundation/hardhat-toolbox-mocha-ethers';

const config: HardhatUserConfig = {
  plugins: [hardhatToolboxMochaEthersPlugin],
  solidity: {
    profiles: {
      default: {
        version: '0.8.28',
      },
      production: {
        version: '0.8.28',
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
    },
  },
  networks: {
    localhost_ethereum: {
      type: 'edr-simulated',
      chainId: 1031337,
    },
    localhost_polygon: {
      type: 'edr-simulated',
      chainId: 1000137,
    },
    localhost_optimism: {
      type: 'edr-simulated',
      chainId: 1000010,
    },
    localhost_arbitrum: {
      type: 'edr-simulated',
      chainId: 1042161,
    },
    localhost_base: {
      type: 'edr-simulated',
      chainId: 1008453,
    },
    localhost_ethereum_http: {
      type: 'http',
      url: 'http://0.0.0.0:8545',
    },
    localhost_polygon_http: {
      type: 'http',
      url: 'http://0.0.0.0:8546',
    },
    localhost_optimism_http: {
      type: 'http',
      url: 'http://0.0.0.0:8547',
    },
    localhost_arbitrum_http: {
      type: 'http',
      url: 'http://0.0.0.0:8548',
    },
    localhost_base_http: {
      type: 'http',
      url: 'http://0.0.0.0:8549',
    },
  },
};

export default config;
