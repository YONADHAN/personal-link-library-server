const mongoose = require("mongoose");

const TopicSchema = new mongoose.Schema(
  {
    UserId:{
      type: mongoose.Schema.Types.ObjectId,
      ref:"User",
      required: true,
    },
    topicName: {
      type: String,
      required: true,
    },

    topicImportance: {
      type: Number,
      enum: [1, 2, 3, 4, 5, 6],
      default: 3,
    },
  },
  { timestamps: true }
);
TopicSchema.index({ UserId: 1, topicName: 1 });
module.exports = mongoose.model("Topic", TopicSchema);