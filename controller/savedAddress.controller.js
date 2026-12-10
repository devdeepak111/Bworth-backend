const { savedLocationAddress } = require('../models');

exports.addsavedLocationAddress = async (req, res) => {
  try {
    const AddAllLocationAddress = await savedLocationAddress.create(req.body);
    res.status(201).json(AddAllLocationAddress);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllsavedLocationAddress = async (req, res) => {
  try {
    const AllLocationAddress = await savedLocationAddress.findAll();
    res.json(AllLocationAddress);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.savedLocationAddressById = async (req, res) => {
  try {
    const AllLocationAddressByID = await savedLocationAddress.findOne({ where: { savedaddress: req.body.savedaddress } });
    res.status(201).json(AllLocationAddressByID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
