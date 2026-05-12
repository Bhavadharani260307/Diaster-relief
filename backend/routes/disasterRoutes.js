const express = require("express");
const { createDisaster, getDisasters } = require("../controllers/disasterController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getDisasters);
router.post("/", protect, createDisaster);

module.exports = router;
