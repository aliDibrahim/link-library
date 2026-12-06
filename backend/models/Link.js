const mongoose = require("mongoose");

const linkSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    url: {
      type: String,
      required: true
    },
    image: {
      type: String, // filename
      required: true
    },
    group: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group",
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Link", linkSchema);
