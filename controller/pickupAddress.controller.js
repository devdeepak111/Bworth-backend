const { pickupAddress } = require('../models');

exports.addPickupAddress = async (req, res) => {
  try {
    const newPickupAddress = await pickupAddress.create(req.body);
    if (newPickupAddress) {
      res.status(201).json({
        message: "API successful: Pickup Address added successfully.",
        data: newPickupAddress
      });
    } else {
      res.status(400).json({ message: "API failed: Pickup Address could not be added." });
    }
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};

exports.getAllPickupAddresses = async (req, res) => {
  try {
    const allPickupAddresses = await pickupAddress.findAll();
    if (allPickupAddresses.length > 0) {
      res.status(200).json({
        message: "API successful: All Pickup Addresses retrieved successfully.",
        data: allPickupAddresses
      });
    } else {
      res.status(404).json({ message: "API failed: No Pickup Addresses found." });
    }
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};

exports.pickupAddressById = async (req, res) => {
  try {
    const pickupAddressById = await pickupAddress.findAll({ where: { loginId: req.query.loginId } });
    if (pickupAddressById) {
      res.status(200).json({
        message: "API successful: Pickup Address retrieved successfully.",
        data: pickupAddressById
      });
    } else {
      res.status(404).json({ message: "API failed: Pickup Address not found." });
    }
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};
