const { checkPhoneNumber } = require('../models');

exports.addcheckPhoneNumber = async (req, res) => {
  try {
    const addcheckPhoneNumberlog = await checkPhoneNumber.create(req.body);
    res.status(201).json(addcheckPhoneNumberlog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllcheckPhoneNumber = async (req, res) => {
  try {
    const getcheckPhoneNumberlog = await checkPhoneNumber.findAll();
    res.json(getcheckPhoneNumberlog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getcheckPhoneNumberById = async (req, res) => {
  try {
    const getcheckPhoneNumberID = await checkPhoneNumber.findOne({ where: { checkphoneNumber: req.body.checkphoneNumber } });
    res.status(201).json(getcheckPhoneNumberID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
