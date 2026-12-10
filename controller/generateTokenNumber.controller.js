const { generatetokenNumber } = require('../models');

exports.addGenerateTokenNumber = async (req, res) => {
  try {
    const addTokenNumberlog = await generatetokenNumber.create(req.body);
    res.status(201).json(addTokenNumberlog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllGenerateTokenNumber = async (req, res) => {
  try {
    const getTokenNumberlog = await generatetokenNumber.findAll();
    res.json(getTokenNumberlog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getGenerateTokenNumberById = async (req, res) => {
  try {
    const getTokenNumberID = await generatetokenNumber.findOne({ where: { generatetokenNumber: req.body.generatetokenNumber } });
    res.status(201).json(getTokenNumberID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
