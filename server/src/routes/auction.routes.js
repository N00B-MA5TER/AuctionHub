const express = require("express");
const {
  create,
  getAll,
  getOne,
  update,
  remove
} = require("../controllers/auction.controller");

const { authenticate, authorize } = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", getAll);
router.get("/:id", getOne);

// Admin only routes
router.post("/", authenticate, authorize("admin"), create);
router.put("/:id", authenticate, authorize("admin"), update);
router.delete("/:id", authenticate, authorize("admin"), remove);

module.exports = router;