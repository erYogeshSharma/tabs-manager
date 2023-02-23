const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const urlSchema = mongoose.Schema(
  {
    url: {
      type: String,
      required: true,
    },
    openedAt: {
      type: Date,
      default: Date.now,
    },
    closedAt: {
      type: Date,
      default: Date.now,
    },
    title: {
      type: String,
    },
    tab: { type: ObjectId, ref: "Tab" },
    user: { type: ObjectId, ref: "User" },
  },
  {
    timeStamps: true,
  }
);

module.exports = mongoose.model("URL", urlSchema);
