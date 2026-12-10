const { otpLogs } = require('../models');

exports.addOtpLogs = async (req, res) => {
  try {
    const log = await otpLogs.create(req.body);
    res.status(201).json(log);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllOtpLog = async (req, res) => {
  try {
    const log = await otpLogs.findAll();
    res.json(log);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.OtpById = async (req, res) => {
  try {
    const OtpID = await otpLogs.findOne({ where: { otp: req.body.otp } });
    res.status(201).json(OtpID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
