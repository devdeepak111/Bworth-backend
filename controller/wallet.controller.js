const { userWallet } = require('../models');

exports.addUserWallet = async (req, res) => {
  try {
    const wallet = await userWallet.create(req.body);
    res.status(201).json(wallet);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAllUserWallet = async (req, res) => {
  try {
    const usersWallet = await userWallet.findAll();
    res.json(usersWallet);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
exports.getUserWalletById = async (req, res) => {
  try {
    const UserWalletID = await otpLogs.findOne({ where: { userId: req.body.userId } });
    res.status(201).json(UserWalletID);
  } catch (error) {
    res.status(500).send(error.message);
  }
};
