const express = require("express");
const {
  createLink,
  getLinks,
  updateLink,
  deleteLink
} = require("../controllers/linkController");

const upload = require("../middleware/upload");

const router = express.Router();

router.post("/", upload.single("image"), createLink);
router.get("/", getLinks);
router.put("/:id", upload.single("image"), updateLink);
router.delete("/:id", deleteLink);

module.exports = router;
