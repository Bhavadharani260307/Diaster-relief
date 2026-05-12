const express = require("express");
const {
  createResource,
  getResources,
  updateResource,
} = require("../controllers/resourceController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", getResources);
router.post("/", protect, authorize("admin", "volunteer"), createResource);
router.put("/:id", protect, authorize("admin", "volunteer"), updateResource);

module.exports = router;
