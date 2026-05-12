const express = require("express");
const {
  assignVolunteer,
  getAssignments,
  updateAssignmentStatus,
} = require("../controllers/assignmentController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", protect, getAssignments);
router.post("/", protect, authorize("admin"), assignVolunteer);
router.put("/:id/status", protect, authorize("admin", "volunteer"), updateAssignmentStatus);

module.exports = router;
