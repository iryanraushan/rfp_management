const Proposal = require("../models/proposal.model");
const Vendor = require("../models/vendor.model");

const compareProposals = async (req, res) => {
  try {
    const { rfpId } = req.params;

    const proposals = await Proposal.find({ rfpId }).populate("vendorId");

    if (proposals.length === 0) {
      return res.status(400).json({
        message: "No proposals available for comparison",
      });
    }

    // Simple weighted scoring
    const scoredProposals = proposals.map((proposal) => {
      const priceScore = proposal.parsedData?.totalPrice
        ? 100 - proposal.parsedData.totalPrice / 1000
        : 50;

      const deliveryScore = proposal.parsedData?.deliveryTimelineDays
        ? 100 - proposal.parsedData.deliveryTimelineDays
        : 50;

      const confidenceScore = proposal.aiConfidenceScore || 50;

      const finalScore =
        priceScore * 0.4 +
        deliveryScore * 0.3 +
        confidenceScore * 0.3;

      return {
        proposalId: proposal._id,
        vendor: proposal.vendorId,
        finalScore,
        breakdown: {
          priceScore,
          deliveryScore,
          confidenceScore,
        },
      };
    });

    scoredProposals.sort((a, b) => b.finalScore - a.finalScore);

    const best = scoredProposals[0];

    return res.json({
      recommendedVendor: best.vendor,
      score: best.finalScore,
      reasoning: {
        price: "Competitive pricing",
        delivery: "Faster delivery",
        confidence: "Clear and structured proposal",
      },
      allComparisons: scoredProposals,
    });
  } catch (error) {
    console.error("Compare proposals error:", error);
    return res.status(500).json({
      message: "Failed to compare proposals",
    });
  }
};

module.exports = { compareProposals };
