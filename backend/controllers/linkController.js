const Link = require("../models/Link");
const Group = require("../models/Group");
const fs = require("fs");
const path = require("path");

// @desc   Create new link
// @route  POST /api/links
const createLink = async (req, res) => {
  try {
    const { title, url, group } = req.body;

    if (!title || !url || !group) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const groupExists = await Group.findById(group);
    if (!groupExists) {
      return res.status(404).json({ message: "Group not found" });
    }

    const link = await Link.create({
      title,
      url,
      image: req.file.filename,
      group
    });

    res.status(201).json(link);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Get all links
// @route  GET /api/links
const getLinks = async (req, res) => {
  try {
    const links = await Link.find()
      .populate("group", "name")
      .sort({ createdAt: -1 });

    res.json(links);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Update link
// @route  PUT /api/links/:id
const updateLink = async (req, res) => {
  try {
    const link = await Link.findById(req.params.id);

    if (!link) {
      return res.status(404).json({ message: "Link not found" });
    }

    const { title, url, group } = req.body;

    if (group) {
      const groupExists = await Group.findById(group);
      if (!groupExists) {
        return res.status(404).json({ message: "Group not found" });
      }
      link.group = group;
    }

    if (title) link.title = title;
    if (url) link.url = url;

    // If new image uploaded → delete old image
    if (req.file) {
      const oldImagePath = path.join(
        __dirname,
        "..",
        "uploads",
        link.image
      );

      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }

      link.image = req.file.filename;
    }

    await link.save();
    res.json(link);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc   Delete link
// @route  DELETE /api/links/:id
const deleteLink = async (req, res) => {
  try {
    const link = await Link.findById(req.params.id);

    if (!link) {
      return res.status(404).json({ message: "Link not found" });
    }

    const imagePath = path.join(__dirname, "..", "uploads", link.image);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    await link.deleteOne();
    res.json({ message: "Link deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createLink,
  getLinks,
  updateLink,
  deleteLink
};
