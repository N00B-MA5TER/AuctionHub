const pool = require("../config/db");
const bcrypt = require("bcrypt");

const SALT_ROUNDS = 10;

async function registerUser({ name, email, password }) {
  const client = await pool.connect();

  try {
    const existing = await client.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );

    if (existing.rows.length > 0) {
      throw { status: 400, message: "Email already registered" };
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const result = await client.query(
      `INSERT INTO users (name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, role`,
      [name, email, hashedPassword]
    );

    return result.rows[0];
  } finally {
    client.release();
  }
}

async function loginUser({ email, password }) {
  const client = await pool.connect();

  try {
    const result = await client.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      throw { status: 400, message: "Invalid credentials" };
    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      throw { status: 400, message: "Invalid credentials" };
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };
  } finally {
    client.release();
  }
}

async function getCurrentUser(userId) {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `SELECT id, name, email, role
       FROM users
       WHERE id = $1`,
      [userId]
    );

    if (result.rows.length === 0) {
      throw { status: 404, message: "User not found" };
    }

    return result.rows[0];
  } finally {
    client.release();
  }
}

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser
};