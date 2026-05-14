const { ethers } = require("ethers");
const provider = require("../config/provider");
const CONTRACTS = require("../constants/contracts");
const abi = [
  "function latestRoundData() view returns (uint80, int256, uint256, uint256, uint80)"
];

const contract = new ethers.Contract(
  CONTRACTS.CHAINLINK_ETH_USD,
  abi,
  provider
);

const fetchEthPrice = async () => {
  try {
    console.info("[BlockchainService] Fetching ETH price");

    const data = await contract.latestRoundData();

    const price = Number(data[1]) / 100000000;

    console.info(`[BlockchainService] ETH Price: ${price}`);

    return {
      success: true,
      price,
    };

  } catch (error) {
    console.error("[BlockchainService] Error:", error.message);
    throw new Error("Failed to fetch ETH price");
  }
};

module.exports = {
  fetchEthPrice,
};
