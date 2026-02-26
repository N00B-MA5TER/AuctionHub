const express = require("express");
const { createBid, history } = require("../controllers/bid.controller");
const { authenticate } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/:auctionId", history);

router.post("/", authenticate, createBid);

module.exports = router;