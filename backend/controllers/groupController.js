const Group = require("../models/Group");
const Link = require("../models/Link");
const fs = require("fs");
const path = require("path");

// @desc   Create new group
// @route  POST /api/groups
const createGroup = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Group name is required" });
    }

    const existingGroup = await Group.findOne({ name });
    if (existingGroup) {
      return res.status(400).json({ message: "Group already exists" });
    }

    const group = await Group.create({ name });
    res.status(201).json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get all groups
// @route  GET /api/groups
const getGroups = async (req, res) => {
  try {
    const groups = await Group.find().sort({ createdAt: 1 });
    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Update group name
// @route  PUT /api/groups/:id
const updateGroup = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Group name is required" });
    }

    const group = await Group.findById(req.params.id);
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    // Check if another group with the same name already exists
    const existingGroup = await Group.findOne({ name, _id: { $ne: group._id } });
    if (existingGroup) {
      return res.status(400).json({ message: "Group name already exists" });
    }

    group.name = name;
    await group.save();

    res.json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Delete group and its links + images
// @route  DELETE /api/groups/:id
const deleteGroup = async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    // Find links in this group
    const links = await Link.find({ group: group._id });

    // Delete images from uploads folder
    links.forEach(link => {
      const imagePath = path.join(__dirname, "..", "uploads", link.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    });

    // Delete links from DB
    await Link.deleteMany({ group: group._id });

    // Delete group
    await group.deleteOne();

    res.json({ message: "Group and related links deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createGroup,
  getGroups,
  updateGroup,
  deleteGroup
};
