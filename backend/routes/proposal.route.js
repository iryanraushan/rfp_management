const express = require("express");
const router = express.Router();
const { createProposal, processProposal } = require("../controllers/proposal.controller");

router.post("/", createProposal);
router.post("/:proposalId/process", processProposal);

module.exports = router;
