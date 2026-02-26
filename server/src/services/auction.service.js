const pool = require("../config/db");

async function createAuction(data) {
  const {
    title,
    description,
    image_url,
    starting_price,
    start_time,
    end_time
  } = data;

  const client = await pool.connect();

  try {
    const result = await client.query(
      `INSERT INTO auctions
       (title, description, image_url, starting_price,
        current_highest_bid, start_time, end_time, status)
       VALUES ($1,$2,$3,$4,$4,$5,$6,'UPCOMING')
       RETURNING *`,
      [title, description, image_url, starting_price, start_time, end_time]
    );

    return result.rows[0];
  } finally {
    client.release();
  }
}

async function getAllAuctions({ status }) {
  const client = await pool.connect();

  try {
    let query = `SELECT * FROM auctions`;
    const values = [];

    if (status) {
      query += ` WHERE status = $1`;
      values.push(status);
    }

    query += ` ORDER BY start_time DESC`;

    const result = await client.query(query, values);

    return result.rows;
  } finally {
    client.release();
  }
}

async function getAuctionById(id) {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `SELECT * FROM auctions WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      throw { status: 404, message: "Auction not found" };
    }

    return result.rows[0];
  } finally {
    client.release();
  }
}

async function updateAuction(id, data) {
  const client = await pool.connect();

  try {
    const fields = [];
    const values = [];
    let index = 1;

    for (let key in data) {
      fields.push(`${key} = $${index}`);
      values.push(data[key]);
      index++;
    }

    if (fields.length === 0) {
      throw { status: 400, message: "No fields to update" };
    }

    values.push(id);

    const result = await client.query(
      `UPDATE auctions
       SET ${fields.join(", ")}
       WHERE id = $${index}
       RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      throw { status: 404, message: "Auction not found" };
    }

    return result.rows[0];
  } finally {
    client.release();
  }
}

async function deleteAuction(id) {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `DELETE FROM auctions WHERE id = $1 RETURNING id`,
      [id]
    );

    if (result.rows.length === 0) {
      throw { status: 404, message: "Auction not found" };
    }

    return true;
  } finally {
    client.release();
  }
}

module.exports = {
  createAuction,
  getAllAuctions,
  getAuctionById,
  updateAuction,
  deleteAuction
};