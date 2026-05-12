const express = require("express");
const upload = require("../middleware/uploadMiddleware");
const {
  createRequest,
  getRequests,
  getAllRequests,
  getUserRequests,
  updateRequestStatus,
} = require("../controllers/requestController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/create", protect, upload.single("image"), createRequest);
router.get("/all", protect, authorize("admin"), getAllRequests);
router.get("/user/:id", protect, getUserRequests);
router.get("/", protect, getRequests);
router.put("/status/:id", protect, authorize("admin", "volunteer"), updateRequestStatus);

module.exports = router;
