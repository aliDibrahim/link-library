const express = require("express");
const {
  createGroup,
  getGroups,
  updateGroup,
  deleteGroup
} = require("../controllers/groupController");

const router = express.Router();

router.post("/", createGroup);
router.get("/", getGroups);
router.put("/:id", updateGroup);
router.delete("/:id", deleteGroup);

module.exports = router;
