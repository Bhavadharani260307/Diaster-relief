const express = require("express");
const { allocateResource, getAllocations } = require("../controllers/allocationController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", protect, authorize("admin", "volunteer"), getAllocations);
router.post("/", protect, authorize("admin"), allocateResource);

module.exports = router;
