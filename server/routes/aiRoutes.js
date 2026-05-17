const express = require("express");

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const router = express.Router();

router.post(
  "/summarize",
  authMiddleware,
  async (req, res) => {

    try {

      const { content } = req.body;

      const shortSummary =
        "AI Summary: " +
        content.substring(0, 80) +
        "...";

      res.json({
        summary: shortSummary,
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  }
);

module.exports = router;