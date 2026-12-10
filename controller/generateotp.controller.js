const { generateOtp } = require('../models');

exports.addgenerateOtpLogs = async (req, res) => {
  try {
    const generaterlog = await generateOtp.create(req.body);
    res.status(201).json(generaterlog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllgenerateOtpLog = async (req, res) => {
  try {
    const generaterlog = await generateOtp.findAll();
    res.json(generaterlog);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.generateOtpById = async (req, res) => {
  try {
    const generaterOtpID = await generateOtp.findOne({ where: { generaterotp: req.body.generaterotp } });
    res.status(201).json(generaterOtpID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
