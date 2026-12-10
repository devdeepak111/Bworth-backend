const { vendorList } = require('../models');

exports.addVendorList = async (req, res) => {
  try {
    const newVendorList = await vendorList.create(req.body);
    if (newVendorList) {
      res.status(201).json({
        message: "API successful: Vendor List added successfully.",
        data: newVendorList
      });
    } else {
      res.status(400).json({ message: "API failed: Vendor List could not be added." });
    }
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};

exports.getAllVendorLists = async (req, res) => {
  try {
    const allVendorLists = await vendorList.findAll({  attributes: ['id', 'vendorImage','vendorName']});
    if (allVendorLists.length > 0) {
      res.status(200).json({
        message: "API successful: All Vendor Lists retrieved successfully.",
        data: allVendorLists
      });
    } else {
      res.status(404).json({ message: "API failed: No Vendor Lists found." });
    }
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};

exports.vendorListById = async (req, res) => {
  try {
    const vendorListById = await vendorList.findOne({ where: { id: req.query.id },attributes: ['id', 'vendorImage','vendorName'] });
    if (vendorListById) {
      res.status(200).json({
        message: "API successful: Vendor List retrieved successfully.",
        data: vendorListById
      });
    } else {
      res.status(404).json({ message: "API failed: Vendor List not found." });
    }
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};
