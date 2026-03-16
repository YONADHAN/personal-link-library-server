const express = require("express");
const validateRequest = require("../middleware/validateRequest");
const authMiddleware = require("../middleware/authMiddleware");

const {
    addNewLinkSchema,
    hideLinkSchema,
    getAllLinksSchema,
    searchLinksSchema,
} = require("../validation/link.validation");

const {
    AddNewLink,
    HideLinkStatusChange,
    GetAllLinksInATopic,
    SearchLinks,
} = require("../controller/link.controller");

const router = express.Router();

router.post("/", authMiddleware, validateRequest(addNewLinkSchema), AddNewLink);
router.patch("/:id/hide", authMiddleware, validateRequest(hideLinkSchema), HideLinkStatusChange);
router.get("/topic/:topicId", authMiddleware, validateRequest(getAllLinksSchema), GetAllLinksInATopic);
router.get("/search", authMiddleware, validateRequest(searchLinksSchema), SearchLinks);

module.exports = router;
