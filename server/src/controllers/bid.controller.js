const { placeBid, getBidHistory } = require("../services/bid.service");

async function createBid(req, res, next) {
  try {
    const { auctionId, amount } = req.body;

    const bid = await placeBid({
      auctionId,
      userId: req.user.id,
      amount
    });

    res.status(201).json({
      success: true,
      bid
    });
  } catch (err) {
    next(err);
  }
}

async function history(req, res, next) {
  try {
    const { auctionId } = req.params;
    const { limit = 20, offset = 0 } = req.query;

    const bids = await getBidHistory({
      auctionId,
      limit: Number(limit),
      offset: Number(offset)
    });

    res.json({
      success: true,
      bids
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createBid,
  history
};