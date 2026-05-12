const express = require("express");
const upload = require("../middleware/uploadMiddleware");
const { login, register } = require("../controllers/authController");

const router = express.Router();

router.post("/register", upload.single("profileImage"), register);
router.post("/login", login);

module.exports = router;
