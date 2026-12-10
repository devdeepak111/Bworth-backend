const { locationAddress } = require('../models');

exports.addLocationAddress = async (req, res) => {
  try {
    const AddAllLocationAddress = await locationAddress.create(req.body);
    res.status(201).json({
      message: "API successful: Location Address added successfully.",
      data: AddAllLocationAddress
    });
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};

exports.getAllLocationAddress = async (req, res) => {
  try {
    const AllLocationAddress = await locationAddress.findAll();
    res.status(200).json({
      message: "API successful: All Location Addresses retrieved successfully.",
      data: AllLocationAddress
    });
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};

exports.LocationAddressById = async (req, res) => {
  try {
    const AllLocationAddressByID = await locationAddress.findOne({ where: { loginId: req.query.loginId } });
    if (AllLocationAddressByID) {
      res.status(200).json({
        message: "API successful: Location Address retrieved successfully.",
        data: AllLocationAddressByID
      });
    } else {
      res.status(404).json({ message: "API failed: Address not found." });
    }
  } catch (error) {
    res.status(500).send({ message: "API failed: " + error.message });
  }
};
