const { processRfpWithAI } = require("../services/rfpAiProcessor");
const RFP = require("../models/rfp.model");
const Vendor = require("../models/vendor.model");
const { sendRfpEmail } = require("../services/email.service");

const createRFP = async (req, res) => {
  try {
    console.log("hello")
    const { rawRequirementText } = req.body;

    if (!rawRequirementText) {
      return res.status(400).json({
        message: "Requirements is required",
      });
    }

    const rfp = await RFP.create({
      title: "Draft RFP",
      rawRequirementText,
      status: "DRAFT",
    });

    return res.status(201).json({
      message: "RFP draft created",
      data: rfp,
    });
  } catch (error) {
    console.error("Create RFP error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const processRFP = async (req, res) => {
  try {
    const { rfpId } = req.params;

    const rfp = await RFP.findById(rfpId);
    if (!rfp) {
      return res.status(404).json({ message: "RFP not found" });
    }

    const aiResult = await processRfpWithAI(rfp.rawRequirementText);

    rfp.structuredData = aiResult.structuredData;
    rfp.budget = aiResult.structuredData.budget;
    rfp.deliveryTimelineDays = aiResult.structuredData.deliveryTimelineDays;
    rfp.aiSummary = aiResult.aiSummary;
    rfp.aiQualityScore = aiResult.aiQualityScore;
    rfp.completenessScore = aiResult.completenessScore;
    rfp.riskFlags = aiResult.riskFlags;
    rfp.status = "DRAFT";

    await rfp.save();

    return res.json({
      message: "RFP processed with AI",
      data: rfp,
    });
  } catch (error) {
    console.error("AI processing error:", error);
    return res.status(500).json({ message: "AI processing failed" });
  }
};
const sendRFPToVendors = async (req, res) => {
  try {
    const { rfpId } = req.params;
    const { vendorIds } = req.body;

    const rfp = await RFP.findById(rfpId);
    if (!rfp) return res.status(404).json({ message: "RFP not found" });

    const vendors = await Vendor.find({ _id: { $in: vendorIds } });

    for (const vendor of vendors) {
      await sendRfpEmail({
        to: vendor.email,
        subject: `RFP Invitation: ${rfp.title}`,
        text: `
        Hello ${vendor.name},

        We would like to invite you to submit a proposal.

        RFP Details:
        ${rfp.rawRequirementText}

        Please reply to this email with your proposal.

        Regards,
        Procurement Team
        `,
      });
    }

    rfp.vendorsSentTo = vendorIds;
    rfp.status = "SENT";
    await rfp.save();

    return res.json({
      message: "RFP sent to vendors successfully",
    });
  } catch (error) {
    console.error("Send RFP error:", error);
    return res.status(500).json({ message: "Failed to send RFP" });
  }
};

module.exports = { createRFP, processRFP, sendRFPToVendors };
