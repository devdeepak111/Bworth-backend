const { savedPinCode } = require('../models');

exports.addSavedPinCode = async (req, res) => {
  try {
    const newSavedPinCode = await savedPinCode.create(req.body);
    res.status(201).json(newSavedPinCode);
  } catch (error) {
    res.status(500).send(error.message);
  }
};


exports.getSavedPinCodeById = async (req, res) => {
  try {
    const pinCodeId = await savedPinCode.findOne({ where: { pinCode: req.query.pinCode } });

    if (!pinCodeId) {
      return res.status(404).json({ message: "pin code does not matched" });
    }

    // res.status(200).json(pinCodeId);
return res.status(200).json({ message: "pin code matched" });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
