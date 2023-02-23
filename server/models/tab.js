const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const tabSchema = mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
    },
    openedAt: {
      type: Date,
      default: Date.now,
    },
    index: {
      type: Number,
      required: true,
    },
    closedAt: {
      type: Date,
      default: Date.now,
    },

    URLs: [{ type: ObjectId, ref: "URL" }],
    window: { type: ObjectId, ref: "Window" },
    user: { type: ObjectId, ref: "User" },
    title: { type: String },
  },
  {
    timeStamps: true,
  }
);

module.exports = mongoose.model("Tab", tabSchema);
