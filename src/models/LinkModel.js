const mongoose = require("mongoose");

const LinkSchema = new mongoose.Schema(
  {
    UserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    linkName: {
      type: String,
      required: true,
      trim: true
    },

    linkUrl: {
      type: String,
      required: true,
      trim: true,
      match: [/^https?:\/\/.+/, "Please use a valid URL"]
    },

    topicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Topic",
      required: true
    },

    // Optional description about why this link is useful
    notes: {
      type: String
    },

    // Tags for cross-topic discovery
    tags: [{
      type: String,
      lowercase: true,
      trim: true
    }],

    // Connect links together (knowledge graph idea)
    relatedLinks: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "Link"
    }],

    // Source of the material
    linkSource: {
      type: String,
      enum: [
        "WatchTower",
        "Awake",
        "Book",
        "Literature",
        "LifeAndMinistry",
        "Video",
        "Bible",
        "External"
      ],
      trim: true,
    },

    whereToApply: {
      type: String,
      enum: [
        "Ministry",
        "Life",
        "Congregation",
        "Field Work",
        "Study/Return Visit"
      ],
      trim: true,
    },
    // Priority while sorting
    linkImportance: {
      type: Number,
      enum: [1, 2, 3, 4, 5, 6],
      default: 3
    },

    // Hide link without deleting
    hidden: {
      type: Boolean,
      default: false
    }

  },
  { timestamps: true }
);

LinkSchema.index({ UserId: 1, topicId: 1, createdAt: -1 });

LinkSchema.index(
  { UserId: 1, topicId: 1, linkUrl: 1 },

);

LinkSchema.index({ linkName: "text", notes: "text", tags: "text" });

module.exports = mongoose.model("Link", LinkSchema);