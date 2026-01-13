const Proposal = require("../models/proposal.model");
const RFP = require("../models/rfp.model");
const Vendor = require("../models/vendor.model");
const { processProposalWithAI } = require("../services/proposalAiProcessor");

const createProposal = async (req, res) => {
  try {
    const { rfpId, vendorId, rawResponseText } = req.body;

    if (!rfpId || !vendorId || !rawResponseText) {
      return res.status(400).json({
        message: "rfpId, vendorId and rawResponseText are required",
      });
    }

    const rfp = await RFP.findById(rfpId);
    if (!rfp) return res.status(404).json({ message: "RFP not found" });

    const vendor = await Vendor.findById(vendorId);
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });

    const proposal = await Proposal.create({
      rfpId,
      vendorId,
      rawResponseText,
    });

    return res.status(201).json({
      message: "Vendor proposal received",
      data: proposal,
    });
  } catch (error) {
    console.error("Create proposal error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const processProposal = async (req, res) => {
  try {
    const { proposalId } = req.params;

    const proposal = await Proposal.findById(proposalId);
    if (!proposal) {
      return res.status(404).json({ message: "Proposal not found" });
    }

    const aiResult = await processProposalWithAI(
      proposal.rawResponseText
    );

    proposal.parsedData = aiResult.parsedData;
    proposal.aiConfidenceScore = aiResult.aiConfidenceScore;

    await proposal.save();

    return res.json({
      message: "Proposal processed with AI",
      data: proposal,
    });
  } catch (error) {
    console.error("Process proposal error:", error);
    return res.status(500).json({
      message: "Failed to process proposal",
    });
  }
};

module.exports = { createProposal, processProposal };
