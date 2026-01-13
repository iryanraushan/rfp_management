const Vendor = require("../models/vendor.model");

// Create vendor
const createVendor = async (req, res) => {
  try {
    const { name, email, companyName, tags } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required",
      });
    }

    const vendor = await Vendor.create({
      name,
      email,
      companyName,
      tags,
    });

    return res.status(201).json({
      message: "Vendor created successfully",
      data: vendor,
    });
  } catch (error) {
    console.error("Create vendor error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

// Get all vendors
const getVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find({ isActive: true }).sort({
      createdAt: -1,
    });

    return res.json({
      data: vendors,
    });
  } catch (error) {
    console.error("Get vendors error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = { createVendor, getVendors };
