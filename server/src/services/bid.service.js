const pool = require("../config/db");
const { getIO } = require("../sockets");

async function placeBid({ auctionId, userId, amount }) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Lock auction row
    const auctionResult = await client.query(
      `SELECT * FROM auctions
       WHERE id = $1
       FOR UPDATE`,
      [auctionId]
    );

    if (auctionResult.rows.length === 0) {
      throw { status: 404, message: "Auction not found" };
    }

    const auction = auctionResult.rows[0];

    // Check status
    if (auction.status !== "ACTIVE") {
      throw { status: 400, message: "Auction is not active" };
    }

    // Check expiration
    const now = new Date();
    if (now > auction.end_time) {
      throw { status: 400, message: "Auction has expired" };
    }

    // Validate amount
    if (Number(amount) <= Number(auction.current_highest_bid)) {
      throw {
        status: 400,
        message: "Bid must be higher than current highest bid"
      };
    }

    // Insert bid
    const bidResult = await client.query(
      `INSERT INTO bids (auction_id, user_id, amount)
       VALUES ($1,$2,$3)
       RETURNING *`,
      [auctionId, userId, amount]
    );

    // Update auction
    await client.query(
      `UPDATE auctions
       SET current_highest_bid = $1,
           current_highest_bidder_id = $2
       WHERE id = $3`,
      [amount, userId, auctionId]
    );

    // Audit log
    await client.query(
      `INSERT INTO audit_logs
       (auction_id, user_id, action_type, metadata)
       VALUES ($1,$2,'BID_PLACED',$3)`,
      [
        auctionId,
        userId,
        JSON.stringify({ amount })
      ]
    );

    await client.query("COMMIT");

    // Emit socket event AFTER commit
    const io = getIO();
    io.to(auctionId).emit("newBid", {
      auctionId,
      amount,
      userId,
      timestamp: new Date()
    });

    return bidResult.rows[0];

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

async function getBidHistory({ auctionId, limit = 20, offset = 0 }) {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `
      SELECT 
        bids.id,
        bids.amount,
        bids.created_at,
        users.id AS user_id,
        users.name AS bidder_name
      FROM bids
      JOIN users ON bids.user_id = users.id
      WHERE bids.auction_id = $1
      ORDER BY bids.created_at DESC
      LIMIT $2 OFFSET $3
      `,
      [auctionId, limit, offset]
    );

    return result.rows;
  } finally {
    client.release();
  }
}

module.exports = {
  placeBid,
  getBidHistory
};