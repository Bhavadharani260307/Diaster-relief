const express = require("express");
const {
  getNotifications,
  getNotificationsByUser,
  markAsRead,
} = require("../controllers/notificationController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, getNotifications);
router.get("/:id", protect, getNotificationsByUser);
router.put("/:id/read", protect, markAsRead);

module.exports = router;
