const { updateAuctionStatuses } = require("../services/auctionStatus.service");

function startAuctionStatusJob() {
  console.log("Auction status job started");

  // Run every 15 seconds
  setInterval(async () => {
    await updateAuctionStatuses();
  }, 15000);
}

module.exports = { startAuctionStatusJob };