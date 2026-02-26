const generateToken = require("../utils/generateToken");
const { registerUser, loginUser, getCurrentUser } = require("../services/auth.service");

async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw { status: 400, message: "All fields are required" };
    }

    const user = await registerUser({ name, email, password });

    const token = generateToken({ id: user.id, role: user.role });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict"
    });

    res.status(201).json({
      success: true,
      user
    });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;

    const user = await loginUser({ email, password });

    const token = generateToken({ id: user.id, role: user.role });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict"
    });

    res.json({
      success: true,
      user
    });
  } catch (err) {
    next(err);
  }
}

function logout(req, res) {
  res.clearCookie("token");
  res.json({ success: true, message: "Logged out successfully" });
}

async function me(req, res, next) {
  try {
    const user = await getCurrentUser(req.user.id);

    res.json({
      success: true,
      user
    });
  } catch (err) {
    next(err);
  }
}


module.exports = {
  register,
  login,
  logout,
  me
};