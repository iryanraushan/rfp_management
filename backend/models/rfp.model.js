const mongoose = require("mongoose");

const rfpSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
    },

    rawRequirementText: {
      type: String,
      required: true,
    },

    structuredData: {
      type: Object, 
      default: {},
    },

    budget: {
      type: Number,
    },

    deliveryTimelineDays: {
      type: Number,
    },

    aiQualityScore: {
      type: Number, 
      min: 0,
      max: 100,
    },

    completenessScore: {
      type: Number,
      min: 0,
      max: 100,
    },

    riskFlags: [
      {
        type: String,
      },
    ],

    aiSummary: {
      type: String,
    },

    status: {
      type: String,
      enum: ["DRAFT", "SENT", "COMPARISON_READY"],
      default: "DRAFT",
    },

    vendorsSentTo: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Vendor",
      },
    ],

    createdBy: {
      type: String,
      default: "system",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("RFP", rfpSchema);
