const { checkotpLogs } = require('../models');

exports.addcheckOtpLogs = async (req, res) => {
  try {
    const checklog = await checkotpLogs.create(req.body);
    res.status(201).json(checklog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllcheckOtpLog = async (req, res) => {
  try {
    const checklog = await checkotpLogs.findAll();
    res.json(checklog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.checkOtpById = async (req, res) => {
  try {
    const checkOtpID = await checkotpLogs.findOne({ where: { checkotp: req.body.checkotp } });
    res.status(201).json(checkOtpID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
