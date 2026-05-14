const express = require("express");
const {
  fetchEthPrice,
} = require("../services/blockchainService");
const router = express.Router();

router.get("/dexolaApiTest", async (req, res) => {
  try {
    const result = await fetchEthPrice();

    return res.status(200).json(result);

  } catch (error) {
    console.error("[Web3Route] Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
