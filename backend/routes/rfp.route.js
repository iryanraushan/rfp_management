const express = require("express");
const router = express.Router();
const { createRFP, processRFP, sendRFPToVendors } = require("../controllers/rfp.controller");

router.post("/", createRFP);
router.post("/:rfpId/process", processRFP);
router.post("/:rfpId/send", sendRFPToVendors);

module.exports = router;
