const pool = require("../config/db");
const { getIO } = require("../sockets");

async function updateAuctionStatuses() {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Activate upcoming auctions
    const activateResult = await client.query(`
      UPDATE auctions
      SET status = 'ACTIVE'
      WHERE status = 'UPCOMING'
        AND start_time <= NOW()
      RETURNING id
    `);

    // Complete active auctions
    const completeResult = await client.query(`
      UPDATE auctions
      SET status = 'COMPLETED'
      WHERE status = 'ACTIVE'
        AND end_time <= NOW()
      RETURNING id, current_highest_bidder_id
    `);

    await client.query("COMMIT");

    const io = getIO();

    // Emit started events
    activateResult.rows.forEach((auction) => {
      io.to(auction.id).emit("auctionStarted", {
        auctionId: auction.id
      });
    });

    // Emit ended events
    completeResult.rows.forEach((auction) => {
      io.to(auction.id).emit("auctionEnded", {
        auctionId: auction.id,
        winner: auction.current_highest_bidder_id
      });
    });

  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Auction status update error:", err);
  } finally {
    client.release();
  }
}

module.exports = { updateAuctionStatuses };