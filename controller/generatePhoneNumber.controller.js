const { generatePhoneNumber } = require('../models');

exports.addgeneratePhoneNumber = async (req, res) => {
  try {
    const addgeneratePhoneNumberlog = await generatePhoneNumber.create(req.body);
    res.status(201).json(addgeneratePhoneNumberlog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllgeneratePhoneNumber = async (req, res) => {
  try {
    const getgeneratePhoneNumberlog = await generatePhoneNumber.findAll();
    res.json(getgeneratePhoneNumberlog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getgeneratePhoneNumberById = async (req, res) => {
  try {
    const getgeneratePhoneNumberID = await generatePhoneNumber.findOne({ where: { generatephoneNumber: req.body.generatephoneNumber } });
    res.status(201).json(getgeneratePhoneNumberID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
