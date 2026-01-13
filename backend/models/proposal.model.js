const mongoose = require("mongoose");

const proposalSchema = new mongoose.Schema(
  {
    rfpId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RFP",
      required: true,
    },

    vendorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true,
    },

    // Raw email content from vendor
    rawResponseText: {
      type: String,
      required: true,
    },

    // AI-parsed structured proposal
    parsedData: {
      totalPrice: Number,
      deliveryTimelineDays: Number,
      warranty: String,
      paymentTerms: String,
      itemBreakdown: [
        {
          itemName: String,
          unitPrice: Number,
          quantity: Number,
        },
      ],
      notes: String,
    },

    aiConfidenceScore: {
      type: Number, // 0–100
      min: 0,
      max: 100,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Proposal", proposalSchema);
