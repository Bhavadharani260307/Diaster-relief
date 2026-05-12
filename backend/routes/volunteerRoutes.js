const express = require("express");
const { getVolunteers } = require("../controllers/userController");
const { addVolunteerResource } = require("../controllers/volunteerController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", protect, authorize("admin"), getVolunteers);
router.post("/add-resource", protect, authorize("volunteer", "admin"), addVolunteerResource);

module.exports = router;
