const express = require("express");
const validateRequest = require("../middleware/validateRequest");
const authMiddleware = require("../middleware/authMiddleware");

const { createTopicSchema, getAllTopicsSchema } = require("../validation/topic.validation");

const {
    CreateTopic,
    GetAllTopics,
} = require("../controller/topic.controller");

const router = express.Router();

router.post("/", authMiddleware, validateRequest(createTopicSchema), CreateTopic);
router.get("/", authMiddleware, validateRequest(getAllTopicsSchema), GetAllTopics);

module.exports = router;
