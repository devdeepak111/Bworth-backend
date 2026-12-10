const { tokenNumber } = require('../models');

exports.addTokenNumber = async (req, res) => {
  try {
    const addTokenNumberlog = await tokenNumber.create(req.body);
    res.status(201).json({
      message: "API successful",
      data: addTokenNumberlog,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllTokenNumber = async (req, res) => {
  try {
    const getTokenNumberlog = await tokenNumber.findAll();
    res.json({
      message: "API successful",
      data: getTokenNumberlog,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getTokenNumberById = async (req, res) => {
  try {
    const getTokenNumberID = await tokenNumber.findOne({ where: { loginId: req.query.loginId } });
    if (!getTokenNumberID) {
      return res.status(404).json({ message: "Token number not found" });
    }
    res.status(200).json({
      message: "API successful",
      data: getTokenNumberID,
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};
