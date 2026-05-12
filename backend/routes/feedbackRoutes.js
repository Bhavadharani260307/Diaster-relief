const express = require("express");
const { createFeedback, getFeedback } = require("../controllers/feedbackController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getFeedback);
router.post("/add", protect, createFeedback);

module.exports = router;
