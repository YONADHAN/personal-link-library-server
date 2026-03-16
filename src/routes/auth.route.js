const express = require("express");
const router = express.Router();
const authController = require("../controller/auth.controller");
const validateRequest = require("../middleware/validateRequest");
const { googleLoginSchema } = require("../validation/auth.validation");

router.post("/google-login", validateRequest(googleLoginSchema), authController.googleLogin);

module.exports = router;