const mongoose = require("mongoose");
const { ObjectId } = mongoose.Schema;

const windowSchema = mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    endedAt: {
      type: Date,
      default: Date.now,
    },
    user: { type: ObjectId, ref: "User" },
  },

  {
    timeStamps: true,
  }
);

module.exports = mongoose.model("Window", windowSchema);
