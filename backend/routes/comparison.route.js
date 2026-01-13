const express = require("express");
const router = express.Router();
const { compareProposals } = require("../controllers/comparison.controller");

router.post("/:rfpId/compare", compareProposals);

module.exports = router;
