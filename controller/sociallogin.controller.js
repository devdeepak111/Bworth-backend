const { socialLogin } = require('../models');

exports.addSocialLoginLogs = async (req, res) => {
  try {
    const log = await socialLogin.create(req.body);
    // log.loginId = log.id;
    //  await log.save();
    res.status(201).json({
      message: 'API successful: Social login log created successfully',
      data: log
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllSocialLoginLog = async (req, res) => {
  try {
    const alllog = await socialLogin.findAll();
    res.json({
      message: 'API successful: Retrieved all social login logs',
      data: alllog
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.SocialLoginById = async (req, res) => {
  try {
    const SocialLoginID = await socialLogin.findOne({ where: { id: req.query.id } });
    if (SocialLoginID) {
      res.status(200).json({
        message: 'API successful: Social login details found',
        data: SocialLoginID
      });
    } else {
      res.status(404).json({ message: 'Social login details not found' });
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
};
