const { checkTokenNumber } = require('../models');

exports.addcheckTokenNumber = async (req, res) => {
  try {
    const addTokenNumberlog = await checkTokenNumber.create(req.body);
    res.status(201).json(addTokenNumberlog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllcheckTokenNumber = async (req, res) => {
  try {
    const getTokenNumberlog = await checkTokenNumber.findAll();
    res.json(getTokenNumberlog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getcheckTokenNumberById = async (req, res) => {
  try {
    const getTokenNumberID = await checkTokenNumber.findOne({ where: { checktokenNumber: req.body.checktokenNumber } });
    res.status(201).json(getTokenNumberID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
