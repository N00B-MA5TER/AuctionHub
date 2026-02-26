const {
  createAuction,
  getAllAuctions,
  getAuctionById,
  updateAuction,
  deleteAuction
} = require("../services/auction.service");

async function create(req, res, next) {
  try {
    const auction = await createAuction(req.body);
    res.status(201).json({ success: true, auction });
  } catch (err) {
    next(err);
  }
}

async function getAll(req, res, next) {
  try {
    const { status } = req.query;
    const auctions = await getAllAuctions({ status });
    res.json({ success: true, auctions });
  } catch (err) {
    next(err);
  }
}

async function getOne(req, res, next) {
  try {
    const auction = await getAuctionById(req.params.id);
    res.json({ success: true, auction });
  } catch (err) {
    next(err);
  }
}

async function update(req, res, next) {
  try {
    const auction = await updateAuction(req.params.id, req.body);
    res.json({ success: true, auction });
  } catch (err) {
    next(err);
  }
}

async function remove(req, res, next) {
  try {
    await deleteAuction(req.params.id);
    res.json({ success: true, message: "Auction deleted" });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  create,
  getAll,
  getOne,
  update,
  remove
};