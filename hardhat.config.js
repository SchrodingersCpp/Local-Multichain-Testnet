import "@nomicfoundation/hardhat-toolbox";

/** @type {import('hardhat/config').HardhatUserConfig} */
export default {
  solidity: "0.8.28",
  networks: {
    localhost_ethereum: {
      url: "http://127.0.0.1:8545",
      chainId: 1031337,
    },
    localhost_polygon: {
      url: "http://127.0.0.1:8546",
      chainId: 1000137,
    },
    localhost_optimism: {
      url: "http://127.0.0.1:8547",
      chainId: 1000010,
    },
    localhost_arbitrum: {
      url: "http://127.0.0.1:8548",
      chainId: 1042161,
    },
    localhost_base: {
      url: "http://127.0.0.1:8549",
      chainId: 1008453,
    },
  },
};
